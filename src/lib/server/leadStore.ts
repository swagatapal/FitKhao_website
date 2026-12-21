import "server-only";

/**
 * Saves website leads to a Google Sheet, or to an Excel workbook on the server.
 *
 *   Sheet "Enquiries"  contact form (customer / investor / franchisee)
 *   Sheet "Callbacks"  request-a-call-back form
 *
 * Google Sheets: set GOOGLE_SHEETS_WEBHOOK_URL and GOOGLE_SHEETS_SECRET (see
 * scripts/google-sheets-leads.gs for the Apps Script and setup steps). When the
 * URL is set, rows go only to the Google Sheet.
 *
 * Otherwise the Excel file lives at LEADS_XLSX_PATH (default: <project>/data/fitkhao-leads.xlsx).
 * The host must keep that path on persistent disk: serverless hosts such as
 * Vercel wipe local files between requests. Download the workbook from
 * GET /api/leads/export with the LEADS_EXPORT_KEY.
 *
 * Writes are queued so two submissions at once can't corrupt the file, and
 * each write goes to a temp file that is then renamed over the original.
 */
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import ExcelJS from "exceljs";

export const leadsFile = process.env.LEADS_XLSX_PATH || path.join(process.cwd(), "data", "fitkhao-leads.xlsx");

type Column = { header: string; key: string; width: number };

const sheets: Record<"Enquiries" | "Callbacks", Column[]> = {
  Enquiries: [
    { header: "Submitted at (IST)", key: "submittedAt", width: 22 },
    { header: "Reference", key: "reference", width: 14 },
    { header: "Category", key: "category", width: 13 },
    { header: "Full name", key: "fullName", width: 24 },
    { header: "Company", key: "company", width: 26 },
    { header: "Email", key: "email", width: 30 },
    { header: "Phone", key: "phone", width: 14 },
    { header: "Subject", key: "subject", width: 34 },
    { header: "Message", key: "message", width: 70 },
    { header: "Accepted privacy & terms", key: "consent", width: 14 },
    { header: "Consent version", key: "consentVersion", width: 18 },
    { header: "Status", key: "status", width: 12 },
  ],
  Callbacks: [
    { header: "Submitted at (IST)", key: "submittedAt", width: 22 },
    { header: "Reference", key: "reference", width: 14 },
    { header: "Name", key: "name", width: 24 },
    { header: "Phone", key: "phone", width: 14 },
    { header: "Preferred time", key: "preferredTime", width: 20 },
    { header: "Note", key: "note", width: 60 },
    { header: "Accepted privacy & terms", key: "consent", width: 14 },
    { header: "Consent version", key: "consentVersion", width: 18 },
    { header: "Status", key: "status", width: 12 },
  ],
};

export type SheetName = keyof typeof sheets;

function istNow() {
  return new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", hour12: false });
}

export function newReference(prefix: string) {
  return `${prefix}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

/** Excel runs cells that start with = + - @ as formulas; neutralise them. */
function safeCell(v: unknown) {
  if (typeof v !== "string") return v;
  return /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
}

function prepareSheet(wb: ExcelJS.Workbook, name: SheetName) {
  let ws = wb.getWorksheet(name);
  if (!ws) {
    ws = wb.addWorksheet(name, { views: [{ state: "frozen", ySplit: 1 }] });
    ws.addRow(sheets[name].map((c) => c.header));
    const header = ws.getRow(1);
    header.font = { bold: true, color: { argb: "FFFFFFFF" } };
    header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF245C36" } };
    header.alignment = { vertical: "middle" };
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: sheets[name].length } };
  }
  // Column keys/widths are not stored in the file; set them on every load.
  sheets[name].forEach((c, i) => {
    const col = ws!.getColumn(i + 1);
    col.key = c.key;
    col.width = c.width;
  });
  return ws;
}

function buildValues(row: Record<string, unknown>) {
  const values: Record<string, unknown> = { submittedAt: istNow(), status: "New" };
  for (const [k, v] of Object.entries(row)) values[k] = safeCell(v);
  return values;
}

const sheetsWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

async function appendToGoogleSheet(sheet: SheetName, row: Record<string, unknown>) {
  const values = buildValues(row);
  const res = await fetch(sheetsWebhook!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.GOOGLE_SHEETS_SECRET ?? "",
      sheet,
      headers: sheets[sheet].map((c) => c.header),
      values: sheets[sheet].map((c) => String(values[c.key] ?? "")),
    }),
    redirect: "follow", // Apps Script answers via a redirect to googleusercontent.com
    signal: AbortSignal.timeout(15000),
    cache: "no-store",
  });
  const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !out?.ok) throw new Error(`Google Sheets save failed (${res.status}): ${out?.error ?? "no JSON reply"}`);
}

let queue: Promise<unknown> = Promise.resolve();

export function appendLead(sheet: SheetName, row: Record<string, unknown>): Promise<void> {
  if (sheetsWebhook) return appendToGoogleSheet(sheet, row);
  if (process.env.VERCEL) {
    // Vercel's file system is read-only, so the Excel fallback can't work there.
    return Promise.reject(
      new Error("GOOGLE_SHEETS_WEBHOOK_URL is not set in Vercel's Environment Variables; leads cannot be saved."),
    );
  }
  const job = queue.then(async () => {
    await fs.mkdir(path.dirname(leadsFile), { recursive: true });
    const wb = new ExcelJS.Workbook();
    const exists = await fs
      .access(leadsFile)
      .then(() => true)
      .catch(() => false);
    if (exists) await wb.xlsx.readFile(leadsFile);
    else wb.creator = "FitKhao website";
    (Object.keys(sheets) as SheetName[]).forEach((n) => prepareSheet(wb, n));
    const ws = prepareSheet(wb, sheet);
    const added = ws.addRow(buildValues(row));
    added.alignment = { vertical: "top", wrapText: true };

    const tmp = `${leadsFile}.${process.pid}.${Date.now()}.tmp`;
    await wb.xlsx.writeFile(tmp);
    await fs.rename(tmp, leadsFile);
  });
  // Keep the queue alive after a failed write; the caller still sees the error.
  queue = job.catch(() => {});
  return job;
}

/** Simple per-form, per-IP limit (key = "form:ip") so the forms can't be used to flood the sheet. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
}
