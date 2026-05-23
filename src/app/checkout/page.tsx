import type { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "주문 · 결제",
  description: "주문 정보를 입력하고 결제를 진행하세요.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
