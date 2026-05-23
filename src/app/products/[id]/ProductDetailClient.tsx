"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  Minus,
  Plus,
  ShoppingCart,
  ChevronRight,
  Package,
  Truck,
  Shield,
  RefreshCw,
} from "lucide-react";
import type { Product } from "@/types";
import { badgeColors, badgeLabels, categoryLabels } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import ProductCard from "@/components/ProductCard";

interface Props {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({ product, related }: Props) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = () => {
    addItem(product, quantity);
    openCart();
  };

  const discountRate = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-zinc-400 mb-6">
        <Link href="/" className="hover:text-zinc-600 transition-colors">
          홈
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-zinc-600 transition-colors">
          전체 상품
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-zinc-600 transition-colors"
        >
          {categoryLabels[product.category]}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-zinc-600 truncate max-w-[180px]">{product.name}</span>
      </nav>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        {/* Images */}
        <div className="space-y-3">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-50">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {product.badge && (
              <span
                className={`absolute top-4 left-4 text-sm font-bold px-3 py-1 rounded-full ${badgeColors[product.badge]}`}
              >
                {badgeLabels[product.badge]}
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === i
                      ? "border-amber-500"
                      : "border-zinc-200 hover:border-zinc-300"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} 이미지 ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          {/* Category & Title */}
          <p className="text-xs font-semibold text-amber-600 uppercase tracking-widest mb-2">
            {categoryLabels[product.category]}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-3 leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    s <= Math.floor(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-zinc-200 text-zinc-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-zinc-700">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-sm text-zinc-400">
              ({product.reviewCount}개 리뷰)
            </span>
          </div>

          {/* Description */}
          <p className="text-zinc-600 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-3xl font-bold text-zinc-900">
              {product.price.toLocaleString()}원
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-zinc-400 line-through">
                  {product.originalPrice.toLocaleString()}원
                </span>
                <span className="text-lg font-bold text-red-500">
                  {discountRate}%
                </span>
              </>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6">
            <div
              className={`w-2 h-2 rounded-full ${
                product.stock > 10
                  ? "bg-green-500"
                  : product.stock > 0
                  ? "bg-amber-500"
                  : "bg-red-500"
              }`}
            />
            <span className="text-sm text-zinc-600">
              {product.stock > 10
                ? "재고 있음"
                : product.stock > 0
                ? `잔여 ${product.stock}개 (품절임박)`
                : "품절"}
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <label className="text-sm font-medium text-zinc-700">수량</label>
            <div className="flex items-center border border-zinc-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 transition-colors"
                aria-label="수량 감소"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center text-sm font-semibold text-zinc-900">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
                disabled={quantity >= product.stock}
                className="w-10 h-10 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 disabled:opacity-30 transition-colors"
                aria-label="수량 증가"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-sm text-zinc-500">
              {(product.price * quantity).toLocaleString()}원
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 flex items-center justify-center gap-2 border-2 border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white font-semibold py-3.5 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" />
              장바구니 담기
            </button>
            <Link
              href="/checkout"
              onClick={() => addItem(product, quantity)}
              className="flex-1 flex items-center justify-center bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold py-3.5 rounded-xl transition-colors text-center"
            >
              바로 구매
            </Link>
          </div>

          {/* Shipping Info */}
          <div className="bg-zinc-50 rounded-2xl p-4 space-y-3">
            {[
              { icon: Truck, text: "30,000원 이상 무료 배송 / 미만 3,000원" },
              { icon: Package, text: "주문 후 1-2 영업일 내 발송" },
              { icon: RefreshCw, text: "수령 후 7일 이내 교환·반품 가능" },
              { icon: Shield, text: "정품 보증 및 품질 보장" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5 text-sm text-zinc-600">
                <Icon className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail & Specs Tabs */}
      <div className="mb-16">
        <div className="border-b border-zinc-200 mb-6">
          <h2 className="text-lg font-bold text-zinc-900 pb-3">상품 상세 정보</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-zinc-800 mb-3">상품 설명</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {product.detailDescription}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 bg-zinc-100 text-zinc-600 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-zinc-800 mb-3">스펙</h3>
            <dl className="space-y-2">
              {Object.entries({
                소재: product.specs.material,
                크기: product.specs.size,
                무게: product.specs.weight,
                색상: product.specs.color,
              }).map(([key, value]) => (
                <div key={key} className="flex text-sm">
                  <dt className="w-16 font-medium text-zinc-500 flex-shrink-0">{key}</dt>
                  <dd className="text-zinc-700">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-zinc-900">연관 상품</h2>
            <Link
              href={`/products?category=${product.category}`}
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              더 보기 →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
