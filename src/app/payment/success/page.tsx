import type { Metadata } from "next";
import PaymentSuccessClient from "./PaymentSuccessClient";

export const metadata: Metadata = { title: "결제 완료" };

export default function PaymentSuccessPage() {
  return <PaymentSuccessClient />;
}
