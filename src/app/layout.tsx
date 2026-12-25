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

const SITE_URL = "https://www.bhaskardev.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bhaskar Bhardwaj — WordPress & Web Platform Engineer",
    template: "%s | Bhaskar Bhardwaj",
  },
  description:
    "WordPress & Web Platform Engineer with 4+ years building custom WordPress architectures, Shopify & WooCommerce storefronts, REST API integrations, and fast Core Web Vitals experiences.",
  authors: [{ name: "Bhaskar Bhardwaj", url: SITE_URL }],
  creator: "Bhaskar Bhardwaj",
  openGraph: {
    title: "Bhaskar Bhardwaj — WordPress & Web Platform Engineer",
    description:
      "4+ years engineering custom WordPress themes/plugins, Shopify storefronts, and high-performance web platforms for agencies and brands.",
    url: SITE_URL,
    siteName: "Bhaskar Bhardwaj",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhaskar Bhardwaj — WordPress & Web Platform Engineer",
    description:
      "4+ years engineering custom WordPress themes/plugins, Shopify storefronts, and fast Core Web Vitals experiences.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Bhaskar Bhardwaj",
      url: SITE_URL,
      jobTitle: "WordPress & Web Platform Engineer",
      email: "mailto:bhaskarbhardwaj1996@gmail.com",
      sameAs: [
        "https://github.com/bhaskarbhardwaj1996-dev",
        "https://www.linkedin.com/in/bhaskar-bhardwaj-/",
      ],
      knowsAbout: [
        "WordPress",
        "PHP",
        "WooCommerce",
        "Shopify Liquid",
        "JavaScript",
        "Next.js",
        "Core Web Vitals",
        "Technical SEO",
        "REST APIs",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Bhaskar Bhardwaj",
      description:
        "Portfolio and engineering case studies of Bhaskar Bhardwaj, WordPress & Web Platform Engineer.",
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body id="top" className="bg-bg text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SITE_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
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