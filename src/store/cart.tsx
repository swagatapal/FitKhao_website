"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { dishes, type Dish } from "@/data/menu";
import { useIsClient } from "@/lib/useClient";

/**
 * Cart: a tiny external store persisted to localStorage.
 * Lines map dish slug -> quantity. Swap `persist`/`load` for the API
 * (/api/cart) once accounts are connected.
 */
type Lines = Record<string, number>;

const KEY = "fitkhao.cart.v1";
const MAX_QTY = 20;
const EMPTY: Lines = {};
const bySlug = new Map(dishes.map((d) => [d.slug, d]));

let state: Lines | null = null;
const listeners = new Set<() => void>();

function load(): Lines {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Lines;
    return Object.fromEntries(Object.entries(saved).filter(([slug, q]) => bySlug.has(slug) && q > 0));
  } catch {
    return {};
  }
}

function getSnapshot(): Lines {
  if (state === null) state = load();
  return state;
}

function setState(next: Lines) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  // Keep tabs in sync.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = load();
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

const actions = {
  add(slug: string, qty = 1) {
    const s = getSnapshot();
    setState({ ...s, [slug]: Math.min(MAX_QTY, (s[slug] ?? 0) + qty) });
  },
  setQty(slug: string, qty: number) {
    const s = { ...getSnapshot() };
    if (qty <= 0) delete s[slug];
    else s[slug] = Math.min(MAX_QTY, qty);
    setState(s);
  },
  remove(slug: string) {
    const s = { ...getSnapshot() };
    delete s[slug];
    setState(s);
  },
  clear() {
    setState({});
  },
};

export interface CartLine {
  dish: Dish;
  qty: number;
  total: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  savings: number;
  ready: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  qtyOf: (slug: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const ready = useIsClient();
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = Object.entries(raw)
      .map(([slug, qty]) => {
        const dish = bySlug.get(slug);
        return dish ? { dish, qty, total: dish.price * qty } : null;
      })
      .filter((l): l is CartLine => l !== null);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.total, 0),
      savings: lines.reduce((n, l) => n + (l.dish.mrp - l.dish.price) * l.qty, 0),
      ready,
      isOpen,
      open,
      close,
      ...actions,
      qtyOf: (slug) => raw[slug] ?? 0,
    };
  }, [raw, ready, isOpen, open, close]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
