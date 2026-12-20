import type { Metadata } from "next";
import { AppOnlyPage } from "@/components/app-gate/AppOnlyPage";

export const metadata: Metadata = {
  title: "Order in the FitKhao app",
  robots: { index: false },
};

export default function Page() {
  return <AppOnlyPage title="Order in the FitKhao app" text="Ordering food, payment and delivery tracking happen in the FitKhao app. Browse the menu here, then order in the app." />;
}
