import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700"], display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  title: "Ajo Circles, save together",
  description: "Rotating savings circles with transparent onchain protection.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
