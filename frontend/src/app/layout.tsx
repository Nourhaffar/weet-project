import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Red_Hat_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VerdaAgo — Sustainable Agriculture & Modern Farm Solutions",
  description:
    "Rooted in the Land, Driven by Innovation. VerdaAgo partners with modern farms for sustainable cultivation, soil health, crop protection, and precision agri-tech.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${redHatMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8f8f5] text-[#1a2418] selection:bg-[#e6e18b] selection:text-[#1a2418]">
        {children}
      </body>
    </html>
  );
}
