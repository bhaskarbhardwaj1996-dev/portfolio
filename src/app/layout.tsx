import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/motion/MotionProvider";
import ScrollProgress from "@/components/motion/ScrollProgress";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bhaskardev.com"),
  title: {
    default: "Bhaskar Bhardwaj — WordPress & Web Platform Engineer",
    template: "%s — Bhaskar Bhardwaj",
  },
  description:
    "WordPress & Web Platform Engineer with 4+ years building custom WordPress architectures, Shopify/WooCommerce storefronts, REST API integrations, and 99/100 Core Web Vitals experiences.",
  openGraph: {
    title: "Bhaskar Bhardwaj — WordPress & Web Platform Engineer",
    description:
      "4+ years engineering custom WordPress themes/plugins, Shopify storefronts, and high-performance web platforms for agencies and brands.",
    url: "https://www.bhaskardev.com",
    siteName: "Bhaskar Bhardwaj",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body id="top" className="bg-bg text-primary antialiased">
        <MotionProvider>
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}