import type { Metadata } from "next";
import { Outfit, Unbounded } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Nori — Organic Ramen Eatery",
  description: "Farm-to-bowl ramen crafted with precision. Every ingredient sourced within 100 miles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${unbounded.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
