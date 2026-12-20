import fs from "node:fs/promises";
import crypto from "node:crypto";
import { connection } from "next/server";
import { leadsFile } from "@/lib/server/leadStore";


/**
 * Download the leads workbook:
 *   curl -H "Authorization: Bearer $LEADS_EXPORT_KEY" https://<site>/api/leads/export -o leads.xlsx
 * Disabled (404) unless LEADS_EXPORT_KEY is set.
 */
export async function GET(req: Request) {
  // Always run per request (never prerendered): the key and the file change at runtime.
  await connection();
  const key = process.env.LEADS_EXPORT_KEY;
  if (!key) return new Response("Not found", { status: 404 });

  const given = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const a = Buffer.from(given);
  const b = Buffer.from(key);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const file = await fs.readFile(leadsFile).catch(() => null);
  if (!file) return new Response("No submissions yet", { status: 404 });
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="fitkhao-leads-${new Date().toISOString().slice(0, 10)}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
