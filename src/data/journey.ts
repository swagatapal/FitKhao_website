import { CalendarCheck2, ChefHat, ClipboardList, MessagesSquare, ShieldCheck, Truck } from "lucide-react";
import { pricing } from "@/config/pricing";

/** The customer journey, shown on How It Works. */
export const journey = [
  {
    icon: MessagesSquare,
    title: "Consultation",
    text: "A certified dietitian goes through your condition, goals and reports, in the app and on a call, and gives remarks.",
    detail: ["Online, by video or phone", "Bring recent reports", "Book on its own, or as part of a plan"],
    image: "/brand/app-consult-form.webp",
  },
  {
    icon: ClipboardList,
    title: "Personalised diet chart",
    text: "Your dietitian applies your category's protocol to your history and writes a chart from our 220+ FitKhao bowls and wraps.",
    detail: [`${pricing.mealsPerDay} meals a day`, "Portions and timing set for you", "Built around your food preferences"],
    image: "/dishes/veg-methi-ragi-wrap-paneer.webp",
  },
  {
    icon: ChefHat,
    title: "Food preparation",
    text: "Our chefs cook the dishes on each person's chart, every day, in our own FSSAI-licensed kitchen.",
    detail: ["Cooked fresh daily", "Led by a 38+ year executive chef", "Same kitchen for plans and outlet orders"],
    image: "/dishes/absolute-protein-salad-non-veg.webp",
  },
  {
    icon: ShieldCheck,
    title: "Quality control",
    text: "The kitchen team checks each meal against the chart before it's packed and sorted by delivery route.",
    detail: ["Checked against your chart", "Packed per person", "Sorted by route"],
    image: "/dishes/gf-vegan-ramen-bowl-power-packed.webp",
  },
  {
    icon: Truck,
    title: "Home delivery",
    text: "Riders take meals along planned routes, so they reach your door fresh and on time.",
    detail: ["Planned delivery routes", "Delivered to your door", "Track in the FitKhao app"],
    image: "/dishes/rice-paper-pockets-vegan.webp",
  },
  {
    icon: CalendarCheck2,
    title: "Dietitian review",
    text: `Every ${pricing.reviewEveryDays} days your dietitian reviews your results and adjusts your chart, so the plan keeps matching your body.`,
    detail: ["Progress check", "Chart adjusted to latest results", "Then the loop continues"],
    image: "/dishes/egg-chicken-ramen-bowl-classic.webp",
  },
];
