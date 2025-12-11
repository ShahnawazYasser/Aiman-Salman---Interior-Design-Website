import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Interior Designer Portfolio | IVS Graduate",
  description:
    "Portfolio of an interior designer specializing in residential and commercial spaces. Clean, elegant, and intentional design.",
  keywords: ["interior design", "interior designer", "IVS", "residential design", "commercial design"],
  authors: [{ name: "Interior Designer" }],
  openGraph: {
    title: "Interior Designer Portfolio",
    description: "Portfolio of an interior designer specializing in residential and commercial spaces.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased bg-beige-50 text-neutral-900`}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

