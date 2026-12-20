import { appendLead, clientIp, newReference, rateLimited } from "@/lib/server/leadStore";
import { consentVersion, enquiryCategories, normaliseEnquiry, validateEnquiry, type LeadResponse } from "@/lib/leads";


/** Contact form (customer / investor / franchisee) → "Enquiries" sheet. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ ok: false, message: "Invalid request." } satisfies LeadResponse, { status: 400 });

  const input = normaliseEnquiry(body);
  const reference = newReference("ENQ");
  // Bots fill the hidden field: pretend success, save nothing.
  if (input.website) return Response.json({ ok: true, reference } satisfies LeadResponse);

  const errors = validateEnquiry(input);
  if (Object.keys(errors).length) {
    return Response.json(
      { ok: false, message: "Please check the highlighted fields.", errors: errors as Record<string, string> } satisfies LeadResponse,
      { status: 422 },
    );
  }
  if (rateLimited(`enquiry:${clientIp(req)}`)) {
    return Response.json(
      { ok: false, message: "Too many messages from this connection. Please try again in a few minutes." } satisfies LeadResponse,
      { status: 429 },
    );
  }

  try {
    await appendLead("Enquiries", {
      reference,
      category: enquiryCategories.find((c) => c.id === input.category)!.label,
      fullName: input.fullName,
      company: input.company,
      email: input.email,
      phone: input.phone,
      subject: input.subject,
      message: input.message,
      consent: "Yes",
      consentVersion,
    });
  } catch (e) {
    console.error("enquiry save failed", e);
    return Response.json(
      { ok: false, message: "We couldn't save your message right now. Please try again, or email us." } satisfies LeadResponse,
      { status: 500 },
    );
  }
  return Response.json({ ok: true, reference } satisfies LeadResponse);
}
