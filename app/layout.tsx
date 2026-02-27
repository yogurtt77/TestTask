import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Serendale AI — Blockchain Infrastructure",
  description:
    "Serendale AI is a high‑throughput blockchain with 120K TPS, instant finality and AI‑driven security for financial, gaming and AI products.",
  openGraph: {
    title: "Serendale AI — Blockchain Infrastructure",
    description:
      "Serendale AI: 120K TPS, instant finality and AI‑driven security.",
    type: "website",
    url: "https://example.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
