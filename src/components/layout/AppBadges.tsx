import { site } from "@/config/site";
import { cn } from "@/lib/format";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
      <path fill="#34A853" d="M3.6 1.8 13.3 12l-9.7 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
      <path fill="#FBBC04" d="m16.6 15.3-3.3-3.3 3.3-3.3 3.8 2.1c1 .6 1 2 0 2.5l-3.8 2Z" />
      <path fill="#EA4335" d="M16.6 15.3 13.3 12l-9.7 10.2c.4.2.9.2 1.4-.1l11.6-6.8Z" />
      <path fill="#4285F4" d="M16.6 8.7 5 1.9c-.5-.3-1-.3-1.4-.1L13.3 12l3.3-3.3Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
      <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.3 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4 1-1.4 1.3-2.7 1.4-2.8-.1 0-2.6-1-2.6-4ZM13.9 5c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4Z" />
    </svg>
  );
}

export function AppBadges({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const badge = cn(
    "inline-flex h-14 items-center gap-3 rounded-2xl px-5 transition",
    tone === "dark" ? "bg-ink text-white hover:bg-brand-900" : "bg-white text-ink hover:bg-brand-50",
  );
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={site.apps.android} target="_blank" rel="noopener noreferrer" className={badge}>
        <PlayIcon />
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wider opacity-70">Get it on</span>
          <span className="text-[17px] font-semibold">Google Play</span>
        </span>
      </a>
      {site.apps.ios ? (
        <a href={site.apps.ios} target="_blank" rel="noopener noreferrer" className={badge}>
          <AppleIcon />
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] uppercase tracking-wider opacity-70">Download on the</span>
            <span className="text-[17px] font-semibold">App Store</span>
          </span>
        </a>
      ) : (
        <span className={cn(badge, "cursor-default opacity-60 hover:bg-inherit")} aria-label="iOS app coming soon">
          <AppleIcon />
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] uppercase tracking-wider opacity-70">Coming soon</span>
            <span className="text-[17px] font-semibold">App Store</span>
          </span>
        </span>
      )}
    </div>
  );
}
