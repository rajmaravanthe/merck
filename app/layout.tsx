import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import Providers from "./providers";
import Layout from "@/src/components/Layout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Drug Development Portfolio Dashboard",
  description:
    "Clinical R&D Portfolio Management System - Track and manage drug development programs, clinical trials, and research initiatives",
  keywords: [
    "drug development",
    "clinical trials",
    "R&D",
    "portfolio management",
    "pharmaceutical",
  ],
  authors: [{ name: "Clinical R&D Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3b82f6",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
