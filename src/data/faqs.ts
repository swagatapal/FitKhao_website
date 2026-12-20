import { pricing } from "@/config/pricing";
import { formatINR } from "@/lib/format";

export const faqs = [
  {
    q: "Can I order or subscribe on this website?",
    a: "No. Ordering food, starting a meal plan, booking a consultation and managing your account all happen in the FitKhao app on Android and iPhone. The website shows our menu, plans and prices so you can look around first.",
  },
  {
    q: "Do I need a meal plan to order food?",
    a: "No. Anyone can order dishes from our menu one at a time in the FitKhao app, with calories and macros shown for each dish. Meal plans are for people who want a dietitian-led routine.",
  },
  {
    q: "Can I book a dietitian consultation without buying a plan?",
    a: `Yes. A one-to-one consultation costs ${formatINR(pricing.consultation.fee)} and stands on its own. If you later choose a meal plan, your dietitian builds your chart from what you discussed.`,
  },
  {
    q: "What is included in a meal plan?",
    a: `A consultation, a personalised diet chart and ${pricing.mealsPerDay} freshly cooked meals a day, delivered to your door. Your dietitian reviews your progress every ${pricing.reviewEveryDays} days and adjusts the chart.`,
  },
  {
    q: "How is the food prepared?",
    a: "Our chefs cook every meal in FitKhao's own FSSAI-licensed kitchen, following the dishes on your diet chart. Meals are packed and sorted by delivery route.",
  },
  {
    q: "Will FitKhao cure my condition?",
    a: "No food plan cures a disease, and we never claim it does. Our plans support you in managing your condition through diet, alongside your doctor's care. Our dietitians advise on food only and never change medication.",
  },
  {
    q: "Which areas do you deliver to?",
    a: "We currently deliver in Chandannagar and nearby towns. Shapoorji Shukhobrishti, New Town and the Ruby belt in Kolkata are coming soon.",
  },
  {
    q: "Can I book diagnostic tests through FitKhao?",
    a: "Diagnostic test booking is coming soon. Until then, you can share recent reports with your dietitian during your consultation.",
  },
  {
    q: "Are prices inclusive of GST?",
    a: `Plan prices are shown before GST. ${pricing.gstPercent}% GST is added when you pay in the app.`,
  },
];
