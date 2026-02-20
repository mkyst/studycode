import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const headingFont = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700"]
});

const bodyFont = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"]
});

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"]
});

export const metadata: Metadata = {
  title: "Code Atlas - 编程资料整合平台",
  description: "学习路径驱动的编程资料整合网站"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
        <div className="grain" />
        <header className="site-header">
          <Link href="/" className="brand">
            CODE ATLAS
          </Link>
          <nav className="nav-links">
            <Link href="/paths">学习路径</Link>
            <Link href="/resources">资料库</Link>
            <Link href="/me/upload">上传资料</Link>
            <Link href="/me/favorites">我的收藏</Link>
            <Link href="/admin">后台</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
