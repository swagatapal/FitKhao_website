import { appendLead, clientIp, newReference, rateLimited } from "@/lib/server/leadStore";
import { cleanPhone, consentVersion, normaliseCallback, validateCallback, type LeadResponse } from "@/lib/leads";


/**
 * Request a call back → "Callbacks" sheet. The app's version
 * (POST /api/user/callback) reads the caller from their login token; the
 * website has no login, so name and number come from the form.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ ok: false, message: "Invalid request." } satisfies LeadResponse, { status: 400 });

  const input = normaliseCallback(body);
  const reference = newReference("CB");
  if (input.website) return Response.json({ ok: true, reference } satisfies LeadResponse);

  const errors = validateCallback(input);
  if (Object.keys(errors).length) {
    return Response.json(
      { ok: false, message: "Please check the highlighted fields.", errors: errors as Record<string, string> } satisfies LeadResponse,
      { status: 422 },
    );
  }
  if (rateLimited(`callback:${clientIp(req)}`)) {
    return Response.json(
      { ok: false, message: "Too many requests from this connection. Please try again in a few minutes." } satisfies LeadResponse,
      { status: 429 },
    );
  }

  try {
    await appendLead("Callbacks", {
      reference,
      name: input.name,
      phone: cleanPhone(input.phone),
      preferredTime: input.preferredTime || "Any time",
      note: input.note,
      consent: "Yes",
      consentVersion,
    });
  } catch (e) {
    console.error("callback save failed", e);
    return Response.json(
      { ok: false, message: "We couldn't save your request right now. Please call us instead." } satisfies LeadResponse,
      { status: 500 },
    );
  }
  return Response.json({ ok: true, reference } satisfies LeadResponse);
}
