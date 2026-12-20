"use client";

import { useMemo, useSyncExternalStore } from "react";

const noop = () => () => {};

/** True after hydration on the client, false during server render/prerender. */
export function useIsClient() {
  return useSyncExternalStore(noop, () => true, () => false);
}

/**
 * Today's date as a stable key, or null during prerender. Dates depend on the
 * visitor's clock, so they must not be baked into prerendered HTML.
 */
export function useToday(): Date | null {
  const key = useSyncExternalStore(noop, () => new Date().toDateString(), () => null);
  return useMemo(() => (key ? new Date(key) : null), [key]);
}
