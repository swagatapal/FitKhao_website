"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Headset, UserRound, X, ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { useAppGate } from "@/components/app-gate/AppGate";
import { Logo } from "@/components/ui/misc";
import { cn } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const { prompt } = useAppGate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-3 sm:py-4",
        )}
      >
        <div className="container-x">
          <nav
            aria-label="Main"
            className={cn(
              "flex h-16 min-w-0 items-center justify-between gap-3 rounded-full pl-4 pr-2 transition-all duration-500 sm:pl-5",
              scrolled
                ? "border border-line/80 bg-white/80 shadow-soft backdrop-blur-xl"
                : "border border-transparent bg-white/50 backdrop-blur-md",
            )}
          >
            <Link href="/" aria-label="FitKhao home" className="shrink-0">
              <Logo />
            </Link>

            <ul className="hidden min-w-0 items-center xl:flex">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] font-medium transition-colors 2xl:px-3 2xl:text-[14.5px]",
                      isActive(item.href) ? "text-brand-700" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-brand-100"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                    {item.badge && (
                      <span className="ml-1.5 rounded-full bg-saffron/20 px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide text-[#8a5a0f]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-1.5">
              {/* Full label on tablets; icon only once the desktop links share the bar, so they never wrap. */}
              <button
                type="button"
                onClick={() => prompt("login")}
                title="Login / Sign Up"
                className="hidden h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[14.5px] font-semibold text-ink hover:bg-ink/5 sm:inline-flex xl:w-11 xl:px-0"
              >
                <UserRound className="size-4 shrink-0" aria-hidden />
                <span className="xl:sr-only">Login / Sign Up</span>
              </button>
              <Link
                href="/support"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-3.5 text-[14.5px] font-semibold text-white transition hover:bg-brand-800 sm:px-4"
                aria-label="Help & Support"
              >
                <Headset className="size-[18px]" aria-hidden />
                <span className="hidden sm:inline">Help</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="grid size-11 place-items-center rounded-full text-ink hover:bg-ink/5 xl:hidden"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="size-5" aria-hidden />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-brand-950 text-white xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-x flex h-[88px] items-center justify-between">
              <Logo tone="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="grid size-11 place-items-center rounded-full bg-white/10"
                aria-label="Close menu"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <ul className="container-x mt-4 flex flex-1 flex-col gap-1 overflow-y-auto">
              {site.nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between border-b border-white/10 py-4 font-display text-[28px] font-bold tracking-tight",
                      isActive(item.href) ? "text-brand-300" : "text-white",
                    )}
                  >
                    <span>
                      {item.label}
                      {item.badge && (
                        <span className="ml-2 rounded-full bg-saffron/25 px-2 py-0.5 align-middle font-sans text-xs font-bold uppercase tracking-wide text-saffron">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <ArrowRight className="size-5 opacity-50" aria-hidden />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container-x grid grid-cols-2 gap-3 pb-8 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  prompt("login");
                }}
                className={buttonClass("glass", "lg")}
              >
                Login / Sign Up
              </button>
              <Link href="/meal-plans" onClick={() => setMobileOpen(false)} className={buttonClass("primary", "lg")}>
                Meal Plans
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
