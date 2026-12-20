import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { dishes } from "@/data/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/menu", "/meal-plans", "/consult", "/diagnostics", "/how-it-works", "/about", "/contact", "/support", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...dishes.map((d) => ({ url: `${site.url}/menu/${d.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
