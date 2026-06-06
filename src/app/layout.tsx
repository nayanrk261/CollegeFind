import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { CompareProvider } from "@/context/CompareContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CompareTray from "@/components/ui/CompareTray";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "CollegeFind | Discover, Compare, and Choose Your Ideal Engineering College",
  description: "Find the best engineering colleges in India. Search by location, fees, rating, and compare placements side-by-side to make the right career decision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-[#f8fafc] text-[#0f172a] min-h-screen flex flex-col`}
      >
        <CompareProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <CompareTray />
          <Footer />
        </CompareProvider>
      </body>
    </html>
  );
}

