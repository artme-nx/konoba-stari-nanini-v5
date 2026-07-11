import type { Metadata } from "next";
import { Caveat, Cormorant_Garamond, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Konoba Stari Nanini — Prvić Luka",
  description:
    "Konoba Stari Nanini, Prvić Luka — kamena konoba u uskoj uličici otoka Prvića. Jela po receptima starih nanini: pohana hobotnica, pršut od tune, peka na najavu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${caveat.variable} ${cormorant.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
