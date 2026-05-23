import Link from "next/link";
import { KeyRound, Globe, Mail, Rss } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-xl text-white mb-3"
            >
              <KeyRound className="w-6 h-6 text-amber-400" strokeWidth={2.5} />
              <span>KeyCraft</span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-500">
              취향 가득한 메카니컬 키캡 키링.
              <br />
              스위치 감성을 손끝에서 느껴보세요.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 hover:text-white transition-colors"
                aria-label="블로그"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 hover:text-white transition-colors"
                aria-label="뉴스레터"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 hover:text-white transition-colors"
                aria-label="RSS"
              >
                <Rss className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">쇼핑</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/products", label: "전체 상품" },
                { href: "/products?category=cherry", label: "체리 MX" },
                { href: "/products?category=alps", label: "ALPS" },
                { href: "/products?category=topre", label: "토프레" },
                { href: "/products?badge=new", label: "신상품" },
                { href: "/products?badge=sale", label: "세일" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">고객 서비스</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "공지사항" },
                { label: "배송 안내" },
                { label: "교환 · 반품 안내" },
                { label: "자주 묻는 질문" },
                { label: "1:1 문의" },
              ].map((item) => (
                <li key={item.label}>
                  <a href="#" className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">고객센터</h3>
            <div className="space-y-2 text-sm">
              <p className="text-white font-bold text-xl">1588-0000</p>
              <p>평일 10:00 – 18:00</p>
              <p className="text-zinc-600 text-xs">점심 12:30 – 13:30 / 주말·공휴일 휴무</p>
              <a
                href="mailto:hello@keycraft.kr"
                className="block mt-2 hover:text-white transition-colors"
              >
                hello@keycraft.kr
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-zinc-600">
          <div className="space-y-1">
            <p>
              <span className="text-zinc-500">(주)키크래프트</span> · 대표 홍길동 · 사업자등록번호 123-45-67890
            </p>
            <p>
              통신판매업신고 제2026-서울강남-0000호 · 서울특별시 강남구 테헤란로 123
            </p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-400 transition-colors">이용약관</a>
            <a href="#" className="hover:text-zinc-400 transition-colors font-semibold text-zinc-400">개인정보처리방침</a>
          </div>
        </div>
        <p className="text-center text-xs text-zinc-700 mt-6">
          © 2026 KeyCraft. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
