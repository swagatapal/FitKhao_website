/**
 * Integration points with the FitKhao backend.
 *
 * Every function returns a `ServiceResult`. When the backend is not connected
 * (no NEXT_PUBLIC_FITKHAO_API_BASE), functions return `{ status: "not-connected" }`
 * and the UI tells the customer that nothing was placed, booked or charged.
 *
 * When connecting, map each function to the matching endpoint used by the
 * FitKhao app (listed per function) and the Razorpay checkout flow.
 */
import { integrations } from "@/config/site";

export type ServiceResult<T> =
  | { status: "ok"; data: T }
  | { status: "not-connected" }
  | { status: "error"; message: string };

async function call<T>(path: string, body: unknown): Promise<ServiceResult<T>> {
  if (!integrations.connected) {
    // Simulate network latency so loading states are visible and honest.
    await new Promise((r) => setTimeout(r, 700));
    return { status: "not-connected" };
  }
  try {
    const res = await fetch(`${integrations.apiBase}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      credentials: "include",
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { status: "error", message: json?.message ?? `Request failed (${res.status})` };
    return { status: "ok", data: (json?.data ?? json) as T };
  } catch {
    return { status: "error", message: "We couldn't reach FitKhao. Check your connection and try again." };
  }
}

export interface Customer {
  name: string;
  phone: string;
  email?: string;
}

export interface Address {
  line1: string;
  line2?: string;
  area: string;
  pincode: string;
  landmark?: string;
}

/** Outlet food order. App endpoints: POST /api/orders/preview, /api/orders/place, Razorpay create-order. */
export function placeFoodOrder(input: {
  items: { dishId: string; quantity: number }[];
  customer: Customer;
  address: Address;
  slot: string;
  notes?: string;
}) {
  return call<{ orderId: string }>("/api/orders/place", input);
}

/** Consultation. App endpoints: GET /api/user/nutritionists, POST /api/user/consultations/book-slot. */
export function bookConsultation(input: {
  dietitianId: string;
  date: string;
  slot: string;
  mode: "video" | "phone";
  customer: Customer & { age?: number; goal?: string; notes?: string };
}) {
  return call<{ bookingId: string }>("/api/user/consultations/book-slot", input);
}

/** Diagnostics. App endpoints: /api/pathology/tests, /tests/:id/labs, POST /api/pathology/bookings. */
export function bookDiagnostics(input: {
  testIds: string[];
  collection: "home" | "lab";
  date: string;
  slot: string;
  customer: Customer & { age?: number; gender?: string };
  address?: Address;
}) {
  return call<{ bookingId: string }>("/api/pathology/bookings", input);
}

/** Meal plan. App endpoints: GET /api/adm/subscription-plan, POST /api/subscription/pricing-preview, /create. */
export function requestMealPlan(input: {
  planId: string;
  area: string;
  conditionId?: string;
  customer: Customer;
}) {
  return call<{ subscriptionId: string }>("/api/subscription/create", input);
}

/** Sign-in. App endpoints: POST /api/auth/send-otp, /api/auth/verify-otp. */
export function sendOtp(phone: string) {
  return call<{ sent: boolean }>("/api/auth/send-otp", { phone });
}
