import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Free AI Video Face Swap Online – Unlimited & No Sign-up",
  description:
    "Swap faces in videos online for free. No signup, no limits. Upload your video and image and see instant AI-powered results. Fast, secure, and completely free.",
  keywords: [
    "ai face swap video online free",
    "video face swap tool no signup",
    "face swap ai free unlimited",
    "free face swap online",
    "ai video face swap",
    "online face swap tool",
    "face swap no sign up",
    "ai face changer video",
  ],
  authors: [{ name: "AI Face Swap" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎭</text></svg>",
  },
  openGraph: {
    title: "Free AI Video Face Swap Online – Unlimited & No Sign-up",
    description:
      "Swap faces in videos online for free. No signup, no limits. Upload your video and image and see instant AI-powered results.",
    type: "website",
    locale: "en_US",
    siteName: "AI Face Swap",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Video Face Swap Online – Unlimited & No Sign-up",
    description:
      "Swap faces in videos online for free. No signup, no limits. Upload your video and image and see instant AI-powered results.",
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
    <html lang="en" suppressHydrationWarning>
       <head>
        <Script
          id="popunder"
          src="https://pl29264722.profitablecpmratenetwork.com/7b/d0/49/7bd0495c83a745df7ffc0cfabc06162e.js"
          strategy="beforeInteractive"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
