/**
 * Renders the plain-text policies from the app's content API
 * (GET /api/app-content/terms | privacy_policy). The first line is the
 * document title (the page has its own <h1>); "1. Heading" lines become h2s.
 */
export function LegalText({ text }: { text: string }) {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(1);
  return (
    <div className="max-w-3xl space-y-4 text-[16px] leading-relaxed text-ink-soft">
      {lines.map((l, i) =>
        /^\d+\.\s+\S/.test(l) && l.length < 90 ? (
          <h2 key={i} className="pt-6 font-display text-xl font-bold text-ink">
            {l}
          </h2>
        ) : (
          <p key={i}>{l}</p>
        ),
      )}
    </div>
  );
}
