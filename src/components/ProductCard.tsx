"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/types";
import { badgeColors, badgeLabels } from "@/data/products";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    openCart();
  };

  const discountRate = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-zinc-100 hover:border-zinc-200 hover:shadow-lg transition-all duration-200"
    >
      {/* Image */}
      <div className="relative aspect-square bg-zinc-50 overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColors[product.badge]}`}
          >
            {badgeLabels[product.badge]}
          </span>
        )}
        {/* Stock badge */}
        {product.stock <= 10 && (
          <span className="absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-100">
            {product.stock <= 5 ? "품절임박" : "소량재고"}
          </span>
        )}
        {/* Add to cart overlay */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-2 right-2 p-2.5 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 hover:bg-amber-500 hover:text-white text-zinc-700 transition-all duration-200 translate-y-1 group-hover:translate-y-0"
          aria-label="장바구니에 담기"
        >
          <ShoppingCart className="w-4 h-4" />
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-zinc-400 mb-1 font-medium uppercase tracking-wide">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-zinc-900 line-clamp-2 leading-snug mb-2 group-hover:text-amber-700 transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium text-zinc-700">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-xs text-zinc-400">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1.5">
          <span className="text-base font-bold text-zinc-900">
            {product.price.toLocaleString()}원
          </span>
          {product.originalPrice && (
            <>
              <span className="text-xs text-zinc-400 line-through">
                {product.originalPrice.toLocaleString()}원
              </span>
              <span className="text-xs font-bold text-red-500">
                {discountRate}%
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
