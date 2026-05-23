"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } =
    useCartStore();
  const total = totalPrice();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="flex-1 bg-black/50 animate-fade-in"
        onClick={closeCart}
        aria-hidden
      />

      {/* Panel */}
      <div className="w-full max-w-sm bg-white h-full flex flex-col animate-slide-in shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
          <h2 className="font-bold text-lg text-zinc-900">
            장바구니{" "}
            <span className="text-amber-500 text-base font-semibold">
              ({items.length})
            </span>
          </h2>
          <button
            onClick={closeCart}
            className="p-1.5 rounded-full text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-zinc-400">
              <ShoppingBag className="w-16 h-16 stroke-1" />
              <p className="text-sm">장바구니가 비어있어요</p>
              <button
                onClick={closeCart}
                className="text-sm font-medium text-amber-600 hover:text-amber-700 underline underline-offset-2"
              >
                쇼핑 계속하기
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-100">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3 p-4">
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${product.id}`}
                      onClick={closeCart}
                      className="text-sm font-medium text-zinc-900 hover:text-amber-600 line-clamp-2 transition-colors"
                    >
                      {product.name}
                    </Link>
                    <p className="text-sm font-bold text-zinc-900 mt-1">
                      {(product.price * quantity).toLocaleString()}원
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-zinc-200 rounded-md overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:bg-zinc-50 transition-colors"
                          aria-label="수량 감소"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-zinc-900">
                          {quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          disabled={quantity >= product.stock}
                          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:bg-zinc-50 disabled:opacity-30 transition-colors"
                          aria-label="수량 증가"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="p-1 text-zinc-400 hover:text-red-500 transition-colors"
                        aria-label="상품 삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-zinc-100 p-5 space-y-4 bg-white">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>상품 합계</span>
                <span>{total.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-sm text-zinc-500">
                <span>배송비</span>
                <span className={total >= 30000 ? "text-green-600 font-medium" : ""}>
                  {total >= 30000 ? "무료" : "3,000원"}
                </span>
              </div>
              {total < 30000 && (
                <p className="text-xs text-amber-600 bg-amber-50 rounded-md px-3 py-2">
                  {(30000 - total).toLocaleString()}원 더 담으면 무료 배송!
                </p>
              )}
              <div className="flex justify-between font-bold text-base text-zinc-900 pt-2 border-t border-zinc-100">
                <span>최종 결제 금액</span>
                <span className="text-amber-600">
                  {(total + (total >= 30000 ? 0 : 3000)).toLocaleString()}원
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold py-3.5 rounded-xl text-center transition-colors"
            >
              구매하기
            </Link>
            <button
              onClick={closeCart}
              className="block w-full text-zinc-500 hover:text-zinc-700 text-sm font-medium py-2 text-center transition-colors"
            >
              쇼핑 계속하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
