# FitKhao website

The customer-facing website for **FitKhao – Healthy Food. Happy You.**
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (all pages prerender statically)
npm run sync:menu    # pull the latest outlet menu + photos from the FitKhao API
```

## Pages

| Route | What it does |
| --- | --- |
| `/` | Homepage: hero, philosophy, how it works, 11 categories, featured dishes, plans, consultation, diagnostics, why FitKhao, testimonials, app, FAQ |
| `/menu` | Food discovery: search, categories, veg / vegan / egg / non-veg, dietary filters, sort. Filters sync to the URL |
| `/menu/[slug]` | Dish detail: photo, price, nutrition split, ingredients, add to cart |
| `/meal-plans` | Six-step journey, area-based pricing, 4-question plan finder, plan vs single dishes |
| `/consult` | Dietitian profile and a 4-step booking: dietitian & mode → date & time → details → review & pay |
| `/diagnostics` | Test catalogue with search and categories, test basket, home or lab collection, patient details |
| `/how-it-works` | Scroll-driven journey: consultation → chart → preparation → QC → delivery → review |
| `/about` | Mission, vision, approach, kitchen, team and advisors, service areas |
| `/account` | Customer dashboard UI (preview data): profile, plan, orders, consultations, tests, addresses, payments, support |
| `/cart`, `/login` | Checkout and OTP sign-in UI |

## Where to change things

| What | File |
| --- | --- |
| Plan prices, GST, consultation fee, service areas | `src/config/pricing.ts` |
| Contact details, app store links, social links, nav | `src/config/site.ts` |
| Nutrition categories copy | `src/data/conditions.ts` |
| Dietitians, chef, team, advisors, testimonials, consultation slots | `src/data/people.ts` |
| Diagnostic tests and prices (**placeholder, indicative**) | `src/data/diagnostics.ts` |
| FAQs | `src/data/faqs.ts` |
| Homepage featured dishes | `featuredSlugs` in `src/data/menu.ts` |
| Brand colours and type scale | `src/app/globals.css` (`@theme`) |

`src/data/menu.generated.json` and `public/dishes/` are produced by `npm run sync:menu`. Don't edit them by hand. The sync only writes customer-facing fields. It drops cost price, kitchen IDs and ingredient quantities, and hides nutrition values that don't add up.

## Backend integration

Every action that needs the backend goes through `src/lib/services.ts`. Each function lists the matching FitKhao app endpoint.

- With `NEXT_PUBLIC_FITKHAO_API_BASE` **unset**, the site runs in *not connected* mode. Forms validate and show a summary, and the UI says plainly that **nothing was placed, booked or charged**, then points to the app.
- To go live: set the variable, check that each payload matches the API, add authentication (OTP → token), and replace `PaymentPlaceholder` with Razorpay checkout (`/api/razorpay/create-order` → `verify-payment`).
- The account dashboard reads `src/data/account-preview.ts` (sample data, labelled as such in the UI). Swap it for the profile, orders, subscription, consultation, pathology, address and wallet endpoints.

## Content to supply before launch

- Official phone, WhatsApp and email (`site.contact`), plus social links
- The real diagnostic test catalogue and prices, then set `pricesIndicative = false`
- Live consultation availability, session length and dietitian languages
- Privacy policy and terms pages
- `NEXT_PUBLIC_SITE_URL` for the production domain

## Content rules

- Plans *support managing* a condition. Never say they treat, prevent or cure one (FSS Advertising & Claims Regulations 2018).
- Testimonials are the two quoted in the company deck. Add new ones only with the customer's consent. Don't invent ratings or statistics.
- Don't show investor, fundraising or financial-projection information on the website.
