"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { XCircle } from "lucide-react";

const errorMessages: Record<string, string> = {
  USER_CANCEL: "결제를 취소하셨습니다.",
  PAY_PROCESS_CANCELED: "결제가 취소되었습니다.",
  PAY_PROCESS_ABORTED: "결제 처리 중 오류가 발생했습니다.",
  REJECT_CARD_COMPANY: "카드사에서 결제를 거절했습니다.",
  EXCEED_MAX_DAILY_PAYMENT_COUNT: "일일 결제 한도를 초과했습니다.",
  NOT_SUPPORTED_INSTALLMENT_PLAN_CARD_OR_MERCHANT: "할부 결제가 지원되지 않는 카드입니다.",
  INVALID_CARD_EXPIRATION: "카드 유효기간이 잘못되었습니다.",
  INVALID_STOPPED_CARD: "정지된 카드입니다.",
};

export default function FailContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") ?? "";
  const message = searchParams.get("message") ?? "결제에 실패했습니다.";

  const displayMessage = errorMessages[code] ?? message;

  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <div className="flex justify-center mb-6">
        <div className="p-4 bg-red-50 rounded-full">
          <XCircle className="w-16 h-16 text-red-400" strokeWidth={1.5} />
        </div>
      </div>

      <h1 className="text-2xl font-bold text-zinc-900 mb-2">결제에 실패했습니다</h1>
      <p className="text-zinc-600 mb-2">{displayMessage}</p>
      {code && (
        <p className="text-xs text-zinc-400 mb-8 font-mono bg-zinc-100 rounded-lg px-3 py-2 inline-block">
          오류 코드: {code}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/checkout"
          className="flex-1 inline-flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          다시 결제하기
        </Link>
        <Link
          href="/products"
          className="flex-1 inline-flex items-center justify-center border-2 border-zinc-200 hover:border-zinc-300 text-zinc-700 font-semibold py-3 rounded-xl transition-colors"
        >
          쇼핑 계속하기
        </Link>
      </div>
    </div>
  );
}
