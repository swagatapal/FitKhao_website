import type { Metadata } from "next";
import { AppOnlyPage } from "@/components/app-gate/AppOnlyPage";

export const metadata: Metadata = {
  title: "My Account",
  robots: { index: false },
};

export default function Page() {
  return <AppOnlyPage title="Your account is in the app" text="Orders, subscriptions, wallet, consultations and reports are all in the FitKhao app." />;
}
