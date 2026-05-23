"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categoryLabels } from "@/data/products";
import type { Category } from "@/types";
import ProductCard from "@/components/ProductCard";

type SortKey = "popular" | "newest" | "price-asc" | "price-desc" | "rating";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "popular", label: "인기순" },
  { value: "newest", label: "신상품순" },
  { value: "rating", label: "평점 높은순" },
  { value: "price-asc", label: "가격 낮은순" },
  { value: "price-desc", label: "가격 높은순" },
];

const categories: Category[] = [
  "all",
  "cherry",
  "alps",
  "topre",
  "linear",
  "tactile",
  "clicky",
];

const badgeOptions = [
  { value: "", label: "전체" },
  { value: "new", label: "NEW" },
  { value: "sale", label: "SALE" },
  { value: "best", label: "BEST" },
  { value: "limited", label: "한정판" },
];

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [showFilter, setShowFilter] = useState(false);

  const activeCategory = (searchParams.get("category") as Category) || "all";
  const activeBadge = searchParams.get("badge") || "";
  const activeSort = (searchParams.get("sort") as SortKey) || "popular";

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (activeBadge) {
      result = result.filter((p) => p.badge === activeBadge);
    }
    switch (activeSort) {
      case "popular":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "newest":
        result.sort((a, b) => (b.badge === "new" ? 1 : 0) - (a.badge === "new" ? 1 : 0));
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
    }
    return result;
  }, [activeCategory, activeBadge, activeSort]);

  const hasActiveFilters = activeCategory !== "all" || activeBadge;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 mb-1">전체 상품</h1>
        <p className="text-sm text-zinc-500">
          {filtered.length}개의 상품
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => updateParam("category", cat === "all" ? "" : cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-zinc-900 text-white"
                : "bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Badge filter */}
          <div className="flex gap-1.5 flex-wrap">
            {badgeOptions.map((b) => (
              <button
                key={b.value}
                onClick={() => updateParam("badge", b.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeBadge === b.value
                    ? "bg-amber-500 text-zinc-900"
                    : "bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          {hasActiveFilters && (
            <button
              onClick={() => {
                router.push(pathname);
              }}
              className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              <X className="w-3 h-3" />
              필터 초기화
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-zinc-400" />
          <select
            value={activeSort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="text-sm text-zinc-700 bg-white border border-zinc-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-zinc-400 cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-zinc-500 font-medium mb-2">검색 결과가 없어요</p>
          <p className="text-sm text-zinc-400">필터를 변경해보세요</p>
          <button
            onClick={() => router.push(pathname)}
            className="mt-4 text-sm font-medium text-amber-600 hover:text-amber-700 underline underline-offset-2"
          >
            전체 상품 보기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
