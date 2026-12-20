import type { Metadata } from "next";
import { AppOnlyPage } from "@/components/app-gate/AppOnlyPage";

export const metadata: Metadata = {
  title: "Sign in on the FitKhao app",
  robots: { index: false },
};

export default function Page() {
  return <AppOnlyPage title="Sign in on the FitKhao app" text="Your FitKhao account lives in the app. Download it and sign in with your mobile number to order, subscribe and book consultations." />;
}
