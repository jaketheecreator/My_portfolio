import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";

export const metadata: Metadata = {
  title: "Amana Braimah",
  description: "A Product Designer crafting intentional digital experiences. Specialized in bridging the gap between design systems and AI-powered development.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Amana Braimah",
    description: "A Product Designer crafting intentional digital experiences. Specialized in bridging the gap between design systems and AI-powered development.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Amana Braimah - Product Designer & AI Developer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amana Braimah",
    description: "A Product Designer crafting intentional digital experiences. Specialized in bridging the gap between design systems and AI-powered development.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] relative">
        <div className="noise-overlay" />
        <CursorGlow />
        <div className="relative z-10 min-h-screen">
          {children}
        </div>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-L8KPJRCQ3K" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-L8KPJRCQ3K');
          `}
        </Script>
      </body>
    </html>
  );
}
