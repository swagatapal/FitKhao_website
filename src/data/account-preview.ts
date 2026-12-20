/**
 * SAMPLE data for the account dashboard preview. Not a real customer.
 * Replace with data from the FitKhao API once sign-in is connected
 * (/api/user/profile, /api/orders/history, /api/subscription/timeline,
 *  /api/user/consultations, /api/pathology/bookings/my, /api/user/delivery-addresses,
 *  /api/wallet/transactions).
 */
export const previewAccount = {
  profile: {
    name: "Your name",
    phone: "+91 98XXX XXXXX",
    email: "you@example.com",
    age: 34,
    gender: "—",
    height: "— cm",
    weight: "— kg",
    category: "general-wellness",
    diet: "Vegetarian",
  },
  plan: {
    planId: "30-day",
    startedOn: "Day 9 of 30",
    progress: 9 / 30,
    nextReview: "In 6 days",
    dietitian: "Moumi Khatua",
    today: [
      { time: "Breakfast", slug: "rice-paper-pockets-veg", status: "Delivered" },
      { time: "Lunch", slug: "veg-methi-ragi-wrap-paneer", status: "Out for delivery" },
      { time: "Snack", slug: "sprouted-gram-salad", status: "Being prepared" },
      { time: "Dinner", slug: "vegan-ramen-bowl-earthy", status: "Scheduled" },
    ],
  },
  orders: [
    { id: "FK-SAMPLE-1042", date: "12 Dec", items: ["chicken-caesar-salad", "plain-chapati-2-pcs"], status: "Delivered" },
    { id: "FK-SAMPLE-1017", date: "03 Dec", items: ["egg-chicken-ramen-bowl-classic"], status: "Delivered" },
    { id: "FK-SAMPLE-0998", date: "26 Nov", items: ["high-protein-vegan-salad", "mushroom-soup"], status: "Cancelled" },
  ],
  consultations: [
    { id: "C-SAMPLE-21", date: "Upcoming · 26 Dec, 10:30 AM", with: "Moumi Khatua", mode: "Video", status: "Scheduled" },
    { id: "C-SAMPLE-14", date: "11 Dec, 6:00 PM", with: "Moumi Khatua", mode: "Phone", status: "Completed" },
  ],
  tests: [{ id: "D-SAMPLE-07", date: "10 Dec", tests: ["hba1c", "lipid-profile"], status: "Report ready" }],
  addresses: [
    { label: "Home", text: "Flat / house, street, Chandannagar, Hooghly 712136", isDefault: true },
    { label: "Work", text: "Office address, landmark, Chandannagar", isDefault: false },
  ],
  payments: [
    { date: "11 Dec", text: "30-Day Transform plan", amount: 9960, method: "UPI" },
    { date: "11 Dec", text: "Dietitian consultation", amount: 1000, method: "UPI" },
    { date: "03 Dec", text: "Food order FK-SAMPLE-1017", amount: 297, method: "Card" },
  ],
};
