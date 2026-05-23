import type { Metadata } from "next";
import { Suspense } from "react";
import FailContent from "./FailContent";
import { Loader2 } from "lucide-react";

export const metadata: Metadata = { title: "결제 실패" };

export default function PaymentFailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 text-zinc-400 animate-spin" />
        </div>
      }
    >
      <FailContent />
    </Suspense>
  );
}
