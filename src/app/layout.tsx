import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "클라이밍 루틴",
  description: "인스타그램에서 모은 클라이밍 운동 정리 — 매일 루틴, 워밍업, 트레이닝",
};

const nav = [
  { href: "/", label: "매일 루틴" },
  { href: "/warmup", label: "워밍업" },
  { href: "/training", label: "트레이닝" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-stone-100 font-sans text-stone-900 antialiased">
        <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold tracking-tight">
              🧗 클라이밍 루틴
            </Link>
            <nav className="flex gap-1 text-sm font-medium">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-2xl px-4 py-6">{children}</main>
        <footer className="mx-auto max-w-2xl px-4 pb-8 text-center text-xs text-stone-400">
          인스타그램 게시물 18개를 정리한 내용이에요. 운동 중 통증이 있으면 무리하지 마세요.
        </footer>
      </body>
    </html>
  );
}
