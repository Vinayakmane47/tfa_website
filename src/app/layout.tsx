import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import { ChatbotWidget } from "@/components/chatbot/chatbot-widget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tfalegal.com.au"),
  title: {
    default: "TFA Legal - Law + Psychology, Working Together",
    template: "%s | TFA Legal",
  },
  description:
    "TFA Legal integrates expert legal support with psychology and counselling. A trauma-informed, client-first approach for individuals, families, and businesses in Melbourne and Brisbane.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://www.tfalegal.com.au",
    siteName: "TFA Legal",
    title: "TFA Legal - Law + Psychology, Working Together",
    description:
      "Integrated legal and psychology support for individuals, families, and businesses across Victoria and Queensland.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TFA Legal - Law + Psychology, Working Together",
    description:
      "Integrated legal and psychology support for individuals, families, and businesses across Victoria and Queensland.",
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
    <html lang="en-AU">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <ChatbotWidget />
        <Toaster />
      </body>
    </html>
  );
}
