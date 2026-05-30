import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import FirebaseAnalytics from "@/components/FirebaseAnalytics";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Mez — Book Your Perfect Table",
  description:
    "AI-powered restaurant table booking. Browse fine dining, rooftops, and new openings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`} suppressHydrationWarning>
        <Navbar />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
        <ChatWidget />
        <FirebaseAnalytics />
      </body>
    </html>
  );
}
