import type { Metadata } from "next";
import { AccountDashboard } from "@/components/account/AccountDashboard";

export const metadata: Metadata = {
  title: "My Account",
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <div className="container-x pb-24 pt-32 sm:pt-36">
      <h1 className="display-md mb-10">My account</h1>
      <AccountDashboard />
    </div>
  );
}
