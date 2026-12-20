/**
 * Site-wide configuration. Edit values here rather than in components.
 * Anything set to `null` is hidden from the site until it is filled in.
 */
export const site = {
  name: "FitKhao",
  tagline: "Healthy Food. Happy You.",
  slogan: "FitKhao, Fit Raho!",
  description:
    "Personalised nutrition, expert dietitian guidance and freshly prepared healthy meals, delivered to your doorstep.",
  // TODO(deploy): set NEXT_PUBLIC_SITE_URL to the production domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  contact: {
    // Same support contacts as the FitKhao app's Help & Support sheet.
    phone: "9635139595" as string | null,
    whatsapp: null as string | null,
    email: "support@fitkhao.com" as string | null,
    address: "Chandannagar, Hooghly, West Bengal",
  },

  apps: {
    android: "https://play.google.com/store/apps/details?id=com.fitkhao.fitkhao_user",
    ios: "https://apps.apple.com/in/app/fitkhao/id6809030634" as string | null,
  },

  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Explore Food", href: "/menu" },
    { label: "Meal Plans", href: "/meal-plans" },
    { label: "Consult a Dietitian", href: "/consult" },
    { label: "Book a Test", href: "/diagnostics", badge: "Soon" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as { label: string; href: string; badge?: string }[],
} as const;
