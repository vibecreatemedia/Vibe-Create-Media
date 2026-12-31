import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { VibeyAssistant } from "@/components/VibeyAssistant";
import { SocialVibeCursor } from "@/components/SocialVibeCursor";
import { SITE } from "@/data/vcm";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Vibe Create Media | Growth, Marketing & Branding Partner",
    template: "%s | Vibe Create Media",
  },
  description:
    "We build powerful brands, create compelling content, and engineer digital growth systems that help ambitious businesses stand out and scale.",
  icons: {
    icon: "/images/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Vibe Create Media | Growth, Marketing & Branding Partner",
    description:
      "Strategy-led performance marketing, branding, UGC video production, and full-stack digital growth systems.",
    images: [{ url: "/images/logo-full.png", width: 1200, height: 630, alt: "Vibe Create Media" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vibe Create Media | Growth, Marketing & Branding Partner",
    description:
      "We turn ambition into digital growth through strategy, creativity, technology, and execution.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#000000] text-white selection:bg-[#490404] selection:text-[#EEDEC5]">
        <MotionProvider>
          <Navbar />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <VibeyAssistant />
          <SocialVibeCursor />
        </MotionProvider>
      </body>
    </html>
  );
}
