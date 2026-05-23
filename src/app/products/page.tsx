import type { Metadata } from "next";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "전체 상품",
  description: "키캡 키링 전체 상품 목록. 체리 MX, ALPS, 토프레, 리니어, 택타일, 클리키 컬렉션.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center py-32">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      }
    >
      <ProductsClient />
    </Suspense>
  );
}
