import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFAB } from "@/components/layout/whatsapp-fab";
import { MobileStickyBar } from "@/components/layout/mobile-sticky-bar";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | FitLunge",
    default: "FitLunge — Medically Supervised Weight Loss for Women",
  },
  description:
    "A medically supervised weight-loss program built for women's biology — real meal plans, a private support community, and results that last. Over 700 women have already started.",
  keywords: [
    "weight loss for women",
    "medically supervised weight loss",
    "women weight loss program Nigeria",
    "meal plans for women",
    "FitLunge",
    "online weight loss coaching",
  ],
  authors: [{ name: "FitLunge" }],
  creator: "FitLunge",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://fitlunge.com",
    siteName: "FitLunge",
    title: "FitLunge — Medically Supervised Weight Loss for Women",
    description:
      "Movement is medicine — not a debt you pay for eating. Join 700+ women in a medically supervised weight-loss program built for your biology.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1550259979-ed79b48d2a30?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "FitLunge — Medically Supervised Weight Loss for Women",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FitLunge — Medically Supervised Weight Loss for Women",
    description:
      "Movement is medicine — not a debt you pay for eating. Join 700+ women.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="bg-ink-black text-pure-white font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFAB />
        <MobileStickyBar />
      </body>
    </html>
  );
}
