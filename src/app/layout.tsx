import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import SpotlightEffect from "@/components/SpotlightEffect";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdullah Mahmood | Software Engineer & Quantum ML Researcher",
  description:
    "Portfolio of Abdullah Mahmood: software engineer (.NET, SQL Server, Angular, React, Next.js) and researcher in quantum machine learning and reliable medical AI.",
  openGraph: {
    title: "Abdullah Mahmood | Software Engineer & Quantum ML Researcher",
    description:
      "Software engineer building scalable products, researching quantum machine learning and reliable medical AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SpotlightEffect />
        {children}
      </body>
    </html>
  );
}
