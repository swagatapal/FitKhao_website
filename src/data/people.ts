/**
 * People shown on the site. Source: FitKhao pitch deck (2026).
 * Add more dietitians to `dietitians` as they join; the booking flow picks them up.
 */
export interface Dietitian {
  id: string;
  name: string;
  role: string;
  photo: string;
  credentials: string[];
  bio: string;
  languages: string[];
  specialities: string[];
}

export const dietitians: Dietitian[] = [
  {
    id: "moumi-khatua",
    name: "Moumi Khatua",
    role: "Consultant Dietitian",
    photo: "/team/moumi-khatua.webp",
    credentials: [
      "Assistant Professor, George Group of Colleges",
      "Formerly with Fitelo and Cha Cha Boocha",
      "Degree in nutrition",
    ],
    bio: "Moumi reviews your condition, goals and reports, writes your diet chart from FitKhao's dishes, and reviews your progress every 15 days.",
    // TODO(content): confirm languages offered in consultations.
    languages: ["Bengali", "Hindi", "English"],
    specialities: ["Diabetes", "Weight management", "Women's health", "Therapeutic diets"],
  },
];

export const chef = {
  name: "Sudip Biswas",
  role: "Executive Chef",
  photo: "/team/sudip-biswas.webp",
  credentials: "Former Head Chef, Kuwait Aviation. 38+ years of experience.",
};

export const coreTeam = [
  { name: "Subho Chakraborty", role: "CEO", note: "Formerly Senior Developer, Forwardly" },
  { name: "Debrup Mukherjee", role: "Growth", note: "MSc Business Analytics, EMLV Paris" },
  { name: "Moumi Khatua", role: "Consultant Dietitian", note: "Assistant Professor, George Group of Colleges" },
  { name: "Sudip Biswas", role: "Executive Chef", note: "38+ years, former Head Chef, Kuwait Aviation" },
];

export const advisors = [
  { name: "Dr. Pranabesh Chakraborty", note: "UGC Professor; former Director, MAKAUT" },
  { name: "Dr. Dhruba Sengupta", note: "Retd. Senior Medical Officer, West Bengal Health Services" },
  { name: "Shaswata Sengupta", note: "Asst. Professor, MAKAUT; Guest Lecturer, Jadavpur University" },
  { name: "Dipesh Chakraborty", note: "Asst. Professor, MAKAUT (Pharmaceutical Technology)" },
];

/** Customer feedback quoted in the FitKhao deck. Add new quotes only with consent. */
export const testimonials = [
  {
    quote: "Hats-off to the chef. I had never thought that vegan food could be so delicious.",
    author: "FitKhao customer",
    context: "Outlet order",
  },
  {
    quote:
      "Both of our menus were so unique and different… Both the quality and the quantity of the food is amazing.",
    author: "FitKhao customer",
    context: "Outlet order",
  },
];

/**
 * Consultation time slots shown on the website.
 * TODO(integration): replace with live availability from GET /api/user/nutritionists.
 */
export const consultationSlots = {
  Morning: ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
  Afternoon: ["2:00 PM", "2:30 PM", "3:30 PM", "4:00 PM"],
  Evening: ["6:00 PM", "6:30 PM", "7:00 PM"],
};
export const bookingWindowDays = 14;
