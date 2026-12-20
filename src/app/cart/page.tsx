import type { Metadata } from "next";
import { Checkout } from "@/components/cart/Checkout";

export const metadata: Metadata = {
  title: "Your Cart & Checkout",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="container-x pb-24 pt-32 sm:pt-36">
      <p className="eyebrow mb-4">
        <span className="h-px w-6 bg-current" /> Checkout
      </p>
      <h1 className="display-md mb-10">Your cart</h1>
      <Checkout />
    </div>
  );
}
