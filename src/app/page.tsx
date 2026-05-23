import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, Shield, RefreshCw, Headphones, Star } from "lucide-react";
import { products, categoryLabels } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import type { Category } from "@/types";

type CategoryTheme = {
  key: Exclude<Category, "all">;
  tagline: string;
  desc: string;
  longDesc: string;
  bg: string;
  dot: string;
  text: string;
  ring: string;
  featured?: boolean;
};

const featuredCategories: CategoryTheme[] = [
  {
    key: "cherry",
    tagline: "Cherry MX",
    desc: "가장 대중적인 스위치",
    longDesc: "독일 체리사의 시그니처. 키보드 커뮤니티가 가장 사랑하는 표준.",
    bg: "from-rose-100 via-red-50 to-orange-50",
    dot: "from-red-400 via-rose-500 to-red-600",
    text: "text-rose-700",
    ring: "ring-rose-200/60",
    featured: true,
  },
  {
    key: "alps",
    tagline: "Alps SKCM",
    desc: "빈티지 감성의 명품",
    longDesc: "1980년대 빈티지 명품 스위치.",
    bg: "from-amber-100 via-yellow-50 to-orange-50",
    dot: "from-amber-400 via-yellow-500 to-orange-500",
    text: "text-amber-700",
    ring: "ring-amber-200/60",
  },
  {
    key: "topre",
    tagline: "Topre EC",
    desc: "무접점 프리미엄",
    longDesc: "정전용량 무접점 방식의 프리미엄 라인업.",
    bg: "from-sky-100 via-blue-50 to-indigo-50",
    dot: "from-sky-400 via-blue-500 to-indigo-500",
    text: "text-sky-700",
    ring: "ring-sky-200/60",
  },
  {
    key: "linear",
    tagline: "Linear",
    desc: "부드러운 리니어",
    longDesc: "걸림 없는 부드러운 키감.",
    bg: "from-emerald-100 via-green-50 to-teal-50",
    dot: "from-emerald-400 via-green-500 to-teal-500",
    text: "text-emerald-700",
    ring: "ring-emerald-200/60",
  },
  {
    key: "tactile",
    tagline: "Tactile",
    desc: "선명한 택타일 범프",
    longDesc: "또렷한 구분감을 가진 택타일 범프.",
    bg: "from-violet-100 via-purple-50 to-fuchsia-50",
    dot: "from-violet-400 via-purple-500 to-fuchsia-500",
    text: "text-violet-700",
    ring: "ring-violet-200/60",
  },
  {
    key: "clicky",
    tagline: "Clicky",
    desc: "딸깍하는 클리키",
    longDesc: "경쾌한 클릭 사운드.",
    bg: "from-zinc-100 via-slate-50 to-stone-50",
    dot: "from-zinc-400 via-slate-500 to-zinc-600",
    text: "text-zinc-700",
    ring: "ring-zinc-200/60",
  },
];

const features = [
  {
    icon: Truck,
    title: "무료 배송",
    desc: "3만원 이상 구매 시 전국 무료 배송",
  },
  {
    icon: Shield,
    title: "정품 보증",
    desc: "모든 상품 정품 인증 및 품질 보장",
  },
  {
    icon: RefreshCw,
    title: "간편 교환·반품",
    desc: "수령 후 7일 이내 무료 반품",
  },
  {
    icon: Headphones,
    title: "고객 지원",
    desc: "평일 10:00-18:00 실시간 상담",
  },
];

const newProducts = products.filter((p) => p.badge === "new").slice(0, 4);
const bestProducts = [...products]
  .sort((a, b) => b.reviewCount - a.reviewCount)
  .slice(0, 4);
const saleProducts = products.filter((p) => p.badge === "sale").slice(0, 4);

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-zinc-900 text-white overflow-hidden min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/assets/keycaps/hero-keycap-collection.png"
            alt="키캡 키링 히어로 이미지"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/20" />
        </div>
        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <div className="max-w-xl">
            <span className="inline-block bg-amber-500 text-zinc-900 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-widest">
              New Arrivals 2026
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
              스위치 감성을
              <br />
              <span className="text-amber-400">손끝에서</span> 느껴보세요
            </h1>
            <p className="text-zinc-300 text-base sm:text-lg mb-8 leading-relaxed">
              체리 MX부터 빈티지 ALPS까지,
              <br />
              키보드 커뮤니티가 사랑하는 스위치를 키링으로.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold px-6 py-3 rounded-xl transition-colors"
              >
                전체 상품 보기
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products?badge=new"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-medium px-6 py-3 rounded-xl transition-colors"
              >
                신상품 보기
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap gap-6 text-sm text-zinc-300">
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              평균 평점 4.8
            </span>
            <span>누적 판매 10,000+</span>
            <span>리뷰 3,200+</span>
            <span>15가지 스위치 컬렉션</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-50 flex-shrink-0">
                  <f.icon className="w-5 h-5 text-amber-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-900">{f.title}</p>
                  <p className="text-xs text-zinc-500 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="absolute inset-x-0 top-12 -z-10 flex justify-center pointer-events-none">
          <div className="h-72 w-[36rem] bg-gradient-to-br from-amber-100/40 via-rose-100/30 to-sky-100/40 blur-3xl rounded-full" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-amber-500" />
              <p className="text-[11px] font-bold text-amber-600 uppercase tracking-[0.25em]">Collection</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight leading-tight">
              스위치 컬렉션
            </h2>
            <p className="text-sm text-zinc-500 mt-3 max-w-md leading-relaxed">
              여섯 가지 시그니처 스위치 패밀리. 손끝의 취향에서 시작하는 컬렉팅.
            </p>
          </div>
          <Link
            href="/products"
            className="self-start sm:self-auto inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition-all group"
          >
            전체 컬렉션 보기
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 auto-rows-[160px] sm:auto-rows-[180px] gap-3 sm:gap-4">
          {featuredCategories.map((cat) => {
            const count = products.filter((p) => p.category === cat.key).length;
            const isFeatured = cat.featured;
            return (
              <Link
                key={cat.key}
                href={`/products?category=${cat.key}`}
                className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${cat.bg} ring-1 ${cat.ring} shadow-sm hover:shadow-2xl hover:shadow-zinc-900/10 hover:-translate-y-1 transition-all duration-500 p-5 sm:p-6 flex flex-col justify-between ${
                  isFeatured ? "col-span-2 row-span-2 sm:p-8" : ""
                }`}
              >
                <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br ${cat.dot} opacity-25 blur-3xl group-hover:opacity-50 group-hover:scale-110 transition-all duration-700`} />
                <div className={`absolute -bottom-16 -left-12 w-32 h-32 rounded-full bg-gradient-to-br ${cat.dot} opacity-10 blur-2xl group-hover:opacity-25 transition-opacity duration-700`} />

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.6),transparent_50%)] pointer-events-none" />

                <div className="relative flex items-start justify-between">
                  <div className={`relative ${isFeatured ? "w-16 h-16 sm:w-20 sm:h-20" : "w-11 h-11 sm:w-12 sm:h-12"}`}>
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${cat.dot} opacity-40 blur-md`} />
                    <div className={`relative w-full h-full rounded-full bg-gradient-to-br ${cat.dot} shadow-xl shadow-zinc-900/20 ring-[6px] ring-white/70 group-hover:ring-white transition-all`} />
                    <div className="absolute top-1 left-2 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white/80 blur-[1px]" />
                  </div>
                  {isFeatured && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-900 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full ring-1 ring-white/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      Most Loved
                    </span>
                  )}
                </div>

                <div className="relative">
                  <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${cat.text} opacity-70 mb-1`}>
                    {cat.tagline}
                  </p>
                  <h3 className={`font-bold text-zinc-900 tracking-tight ${isFeatured ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}>
                    {categoryLabels[cat.key]}
                  </h3>
                  <p className={`text-zinc-600 mt-1.5 leading-relaxed ${isFeatured ? "text-sm sm:text-base max-w-xs" : "text-xs hidden sm:block"}`}>
                    {isFeatured ? cat.longDesc : cat.desc}
                  </p>

                  <div className={`flex items-center justify-between ${isFeatured ? "mt-5 sm:mt-6" : "mt-3"}`}>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${cat.text}`}>
                      <span className="tabular-nums">{count}</span>
                      <span className="text-zinc-400 font-normal">products</span>
                    </span>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/70 backdrop-blur ring-1 ring-white/80 shadow-sm group-hover:bg-zinc-900 group-hover:ring-zinc-900 transition-all duration-300">
                      <ArrowRight className={`w-3.5 h-3.5 ${cat.text} group-hover:text-white group-hover:translate-x-0.5 transition-all`} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-zinc-50 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-xs font-semibold text-amber-600 uppercase tracking-widest mb-1">Best Sellers</p>
              <h2 className="text-2xl font-bold text-zinc-900">인기 상품</h2>
            </div>
            <Link
              href="/products?sort=popular"
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900 flex items-center gap-1 transition-colors"
            >
              더 보기
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {bestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="relative bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-3xl overflow-hidden p-8 sm:p-12 text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative max-w-lg">
            <p className="text-amber-400 text-sm font-bold uppercase tracking-widest mb-3">한정판 컬렉션</p>
            <h2 className="text-3xl font-bold mb-4 leading-tight">
              ALPS & Topre
              <br />
              빈티지 에디션
            </h2>
            <p className="text-zinc-400 mb-6 leading-relaxed">
              1980년대 빈티지 스위치를 재해석한 한정판 키링.
              수량이 매우 제한되어 있습니다.
            </p>
            <Link
              href="/products?badge=limited"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold px-6 py-3 rounded-xl transition-colors"
            >
              한정판 보러가기
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-white py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-xs font-semibold text-amber-600 uppercase tracking-widest mb-1">New Arrivals</p>
              <h2 className="text-2xl font-bold text-zinc-900">신상품</h2>
            </div>
            <Link
              href="/products?badge=new"
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900 flex items-center gap-1 transition-colors"
            >
              전체 신상품
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Sale Section */}
      {saleProducts.length > 0 && (
        <section className="bg-red-50 py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs font-semibold text-red-600 uppercase tracking-widest mb-1">
                  🔥 Hot Sale
                </p>
                <h2 className="text-2xl font-bold text-zinc-900">세일 상품</h2>
              </div>
              <Link
                href="/products?badge=sale"
                className="text-sm font-medium text-zinc-500 hover:text-zinc-900 flex items-center gap-1 transition-colors"
              >
                세일 전체 보기
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
