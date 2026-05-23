import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: {
    default: "KeyCraft — 키캡 키링 전문 쇼핑몰",
    template: "%s | KeyCraft",
  },
  description: "취향 가득한 메카니컬 키캡 키링. 스위치 감성을 손끝에서 느껴보세요.",
  keywords: ["키캡", "키링", "키보드", "메카니컬", "키캡키링", "굿즈"],
  openGraph: {
    title: "KeyCraft — 키캡 키링 전문 쇼핑몰",
    description: "취향 가득한 메카니컬 키캡 키링. 스위치 감성을 손끝에서 느껴보세요.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-[#fafafa]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
