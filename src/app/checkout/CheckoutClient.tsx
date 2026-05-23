"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { loadTossPayments, ANONYMOUS } from "@tosspayments/tosspayments-sdk";
import { useCartStore } from "@/store/cartStore";
import { ChevronRight, ShoppingBag, AlertCircle } from "lucide-react";

const TOSS_CLIENT_KEY =
  process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY ?? "test_ck_D5GePWvyJnrK0W0k6q8gLzN97Eoq";

interface OrderForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  addressDetail: string;
  memo: string;
}

export default function CheckoutClient() {
  const { items, totalPrice, clearCart } = useCartStore();
  const total = totalPrice();
  const shippingFee = total >= 30000 ? 0 : 3000;
  const finalTotal = total + shippingFee;

  const [form, setForm] = useState<OrderForm>({
    name: "",
    email: "",
    phone: "",
    address: "",
    addressDetail: "",
    memo: "",
  });
  const [errors, setErrors] = useState<Partial<OrderForm>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const errs: Partial<OrderForm> = {};
    if (!form.name.trim()) errs.name = "이름을 입력해주세요";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "올바른 이메일을 입력해주세요";
    if (!form.phone.trim() || !/^[0-9]{10,11}$/.test(form.phone.replace(/-/g, "")))
      errs.phone = "올바른 전화번호를 입력해주세요";
    if (!form.address.trim()) errs.address = "배송지를 입력해주세요";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof OrderForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handlePayment = async () => {
    if (!validate()) return;
    if (items.length === 0) return;

    setIsLoading(true);
    try {
      const tossPayments = await loadTossPayments(TOSS_CLIENT_KEY);
      const payment = tossPayments.payment({ customerKey: ANONYMOUS });

      const orderId = `order_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const orderName =
        items.length === 1
          ? items[0].product.name
          : `${items[0].product.name} 외 ${items.length - 1}건`;

      await payment.requestPayment({
        method: "CARD",
        amount: { currency: "KRW", value: finalTotal },
        orderId,
        orderName,
        customerName: form.name,
        customerEmail: form.email,
        customerMobilePhone: form.phone.replace(/-/g, ""),
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      if (error?.code !== "USER_CANCEL") {
        alert(`결제 오류: ${error?.message ?? "알 수 없는 오류가 발생했습니다."}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-16 h-16 text-zinc-300 mx-auto mb-4 stroke-1" />
        <h1 className="text-xl font-bold text-zinc-900 mb-2">장바구니가 비어있어요</h1>
        <p className="text-sm text-zinc-500 mb-6">상품을 담은 후 결제를 진행해주세요.</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          쇼핑하러 가기
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-zinc-400 mb-6">
        <Link href="/" className="hover:text-zinc-600 transition-colors">홈</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-600">주문 · 결제</span>
      </nav>

      <h1 className="text-2xl font-bold text-zinc-900 mb-8">주문 · 결제</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Orderer Info */}
          <section className="bg-white rounded-2xl border border-zinc-100 p-6">
            <h2 className="font-bold text-zinc-900 mb-5">주문자 정보</h2>
            <div className="space-y-4">
              <FormField
                label="이름"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="홍길동"
                error={errors.name}
                required
              />
              <FormField
                label="이메일"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                error={errors.email}
                required
              />
              <FormField
                label="전화번호"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="01012345678"
                error={errors.phone}
                required
              />
            </div>
          </section>

          {/* Shipping Info */}
          <section className="bg-white rounded-2xl border border-zinc-100 p-6">
            <h2 className="font-bold text-zinc-900 mb-5">배송지 정보</h2>
            <div className="space-y-4">
              <FormField
                label="주소"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="서울특별시 강남구 테헤란로 123"
                error={errors.address}
                required
              />
              <FormField
                label="상세 주소"
                name="addressDetail"
                value={form.addressDetail}
                onChange={handleChange}
                placeholder="101동 202호"
              />
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                  배송 메모
                </label>
                <select
                  name="memo"
                  value={form.memo}
                  onChange={handleChange}
                  className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-sm text-zinc-700 focus:outline-none focus:border-zinc-400 bg-white"
                >
                  <option value="">선택 안함</option>
                  <option value="문 앞에 놓아주세요">문 앞에 놓아주세요</option>
                  <option value="경비실에 맡겨주세요">경비실에 맡겨주세요</option>
                  <option value="배송 전 연락 바랍니다">배송 전 연락 바랍니다</option>
                  <option value="부재 시 문자 부탁드립니다">부재 시 문자 부탁드립니다</option>
                </select>
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white rounded-2xl border border-zinc-100 p-6">
            <h2 className="font-bold text-zinc-900 mb-5">결제 수단</h2>
            <div className="p-4 bg-blue-50 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-700">
                <p className="font-medium mb-1">토스페이먼츠 결제창</p>
                <p className="text-blue-600">
                  신용카드, 체크카드, 토스페이, 카카오페이, 네이버페이, 계좌이체 등 모든 결제
                  수단을 지원합니다.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-zinc-100 p-6 sticky top-24">
            <h2 className="font-bold text-zinc-900 mb-5">주문 요약</h2>

            {/* Items */}
            <ul className="space-y-3 mb-5">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-zinc-800 line-clamp-2 leading-snug">
                      {product.name}
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {quantity}개 × {product.price.toLocaleString()}원
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-zinc-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>상품 합계</span>
                <span>{total.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-sm text-zinc-500">
                <span>배송비</span>
                <span className={shippingFee === 0 ? "text-green-600 font-medium" : ""}>
                  {shippingFee === 0 ? "무료" : `${shippingFee.toLocaleString()}원`}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base text-zinc-900 pt-2 border-t border-zinc-100">
                <span>최종 결제</span>
                <span className="text-amber-600 text-lg">
                  {finalTotal.toLocaleString()}원
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 my-4 text-center">
              주문 내용을 확인하였으며{" "}
              <a href="#" className="underline hover:text-zinc-600">이용약관</a> 및{" "}
              <a href="#" className="underline hover:text-zinc-600">개인정보처리방침</a>에
              동의합니다.
            </p>

            <button
              onClick={handlePayment}
              disabled={isLoading}
              className="w-full bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-400 text-white font-bold py-4 rounded-xl transition-colors text-base"
            >
              {isLoading ? "결제창 로딩 중..." : `${finalTotal.toLocaleString()}원 결제하기`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  error?: string;
  required?: boolean;
}

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  required,
}: FormFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full border rounded-xl px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none transition-colors ${
          error
            ? "border-red-400 focus:border-red-500 bg-red-50"
            : "border-zinc-200 focus:border-zinc-400"
        }`}
      />
      {error && (
        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}
