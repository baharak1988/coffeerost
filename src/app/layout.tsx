import type { Metadata, Viewport } from "next";
import { Lalezar, Noto_Naskh_Arabic, Vazirmatn } from "next/font/google";
import "./globals.css";

const sans = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Noto_Naskh_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const display = Lalezar({
  subsets: ["arabic", "latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "کاوورا — قهوه، از دانه تا فنجان",
  description:
    "داستان برشته‌کاری قهوه کاوورا در یک اسکرول: دانه‌ها در آسیاب می‌ریزند، پودر قهوه سبد را پر می‌کند، دستگاه عصاره‌گیری می‌کند و فنجان مقابل شما قرار می‌گیرد.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1c110b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${sans.variable} ${serif.variable} ${display.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
