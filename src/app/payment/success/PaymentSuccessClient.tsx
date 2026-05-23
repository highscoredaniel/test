"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Loader2, Package, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { clearCart } = useCartStore();

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [orderData, setOrderData] = useState<{
    orderId: string;
    orderName: string;
    amount: number;
  } | null>(null);

  useEffect(() => {
    const paymentKey = searchParams.get("paymentKey");
    const orderId = searchParams.get("orderId");
    const amount = searchParams.get("amount");
    const orderName = searchParams.get("orderName");

    if (!paymentKey || !orderId || !amount) {
      router.replace("/");
      return;
    }

    const confirm = async () => {
      try {
        const res = await fetch("/api/payment/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            paymentKey,
            orderId,
            amount: Number(amount),
          }),
        });

        if (!res.ok) throw new Error("결제 검증 실패");

        clearCart();
        setOrderData({
          orderId: orderId,
          orderName: orderName ?? "주문 상품",
          amount: Number(amount),
        });
        setStatus("success");
      } catch {
        setStatus("error");
      }
    };

    confirm();
  }, [searchParams, router, clearCart]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center gap-4 py-24">
        <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
        <p className="text-zinc-600 font-medium">결제를 확인하는 중입니다...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="text-center py-24 max-w-md mx-auto">
        <p className="text-5xl mb-4">😢</p>
        <h1 className="text-xl font-bold text-zinc-900 mb-2">결제 검증에 실패했습니다</h1>
        <p className="text-sm text-zinc-500 mb-6">
          결제는 완료되었을 수 있습니다. 고객센터로 문의해주세요.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-zinc-900 text-white font-semibold px-6 py-3 rounded-xl hover:bg-zinc-800 transition-colors"
        >
          홈으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="flex justify-center mb-6">
        <div className="p-4 bg-green-50 rounded-full">
          <CheckCircle className="w-16 h-16 text-green-500" strokeWidth={1.5} />
        </div>
      </div>
      <h1 className="text-2xl font-bold text-zinc-900 mb-2">결제가 완료되었습니다!</h1>
      <p className="text-zinc-500 mb-8">
        주문해 주셔서 감사합니다. 빠르게 배송해드릴게요.
      </p>

      {orderData && (
        <div className="bg-zinc-50 rounded-2xl p-6 mb-8 text-left space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <Package className="w-5 h-5 text-amber-500" />
            <span className="font-semibold text-zinc-900">주문 정보</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">주문번호</span>
            <span className="font-mono text-zinc-700 text-xs">{orderData.orderId}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">주문 상품</span>
            <span className="font-medium text-zinc-900 text-right max-w-[200px]">
              {orderData.orderName}
            </span>
          </div>
          <div className="flex justify-between text-sm border-t border-zinc-200 pt-3 mt-3">
            <span className="font-semibold text-zinc-900">결제 금액</span>
            <span className="font-bold text-amber-600 text-base">
              {orderData.amount.toLocaleString()}원
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/products"
          className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-zinc-200 text-zinc-700 hover:border-zinc-300 font-semibold py-3 rounded-xl transition-colors"
        >
          계속 쇼핑하기
        </Link>
        <Link
          href="/"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          홈으로
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessClient() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-24">
          <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
