import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "JadenIsBored — DJ / Producer / Creator",
  description:
    "Southern California-based DJ, producer and creator available for festivals, concerts, clubs and events worldwide.",
  keywords: [
    "JadenIsBored",
    "DJ",
    "Producer",
    "Creator",
    "K-pop DJ",
    "Los Angeles DJ",
    "Festival DJ",
    "Electronic Music",
  ],
  authors: [{ name: "JadenIsBored" }],
  creator: "JadenIsBored",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "JadenIsBored",
    title: "JadenIsBored — DJ / Producer / Creator",
    description:
      "Southern California-based DJ, producer and creator available for festivals, concerts, clubs and events worldwide.",
    // TODO: Add OG image when available
    // images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JadenIsBored — DJ / Producer / Creator",
    description:
      "Southern California-based DJ, producer and creator available for festivals, concerts, clubs and events worldwide.",
    // TODO: Add Twitter image when available
    // images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
