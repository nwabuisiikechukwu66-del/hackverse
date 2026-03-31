import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hackverse Software Solutions",
    template: "%s | Hackverse Software Solutions",
  },
  description:
    "Hackverse Software Solutions builds intelligent software platforms powered by AI, automation, and modern cloud infrastructure. Home of Stella AI — the AI Learning Operating System.",
  keywords: [
    "Hackverse",
    "Stella AI",
    "AI software",
    "intelligent systems",
    "software solutions",
    "Nigeria tech",
    "AI learning platform",
    "edtech",
    "Frank Kelechi Oge",
  ],
  authors: [{ name: "Frank Kelechi Oge", url: "https://frankoge.com" }],
  creator: "Hackverse Software Solutions",
  metadataBase: new URL("https://hackversesoftwaresolutions.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hackversesoftwaresolutions.com",
    title: "Hackverse Software Solutions",
    description:
      "Engineering intelligent software for the modern world. AI-powered platforms that solve real problems.",
    siteName: "Hackverse Software Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hackverse Software Solutions",
    description:
      "Engineering intelligent software for the modern world.",
    creator: "@hackverse",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#0B0B0B" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
