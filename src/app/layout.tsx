import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import { getSiteUrl, withBasePath } from "@/lib/site";
import { Providers } from "@/components/providers";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();
const ogImage = withBasePath("/og.jpg");
const canonicalUrl = withBasePath("/") || "/";
const title = "Sarveshwaran Krishnan — Software & Game Developer";
const description =
  "Portfolio of Sarveshwaran Krishnan, a software and game developer from Coimbatore building real-time data platforms, AI tools, security systems and interactive experiences.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Sarveshwaran Krishnan",
  },
  description,
  applicationName: "Sarveshwaran Krishnan — Portfolio",
  keywords: [
    "Sarveshwaran Krishnan",
    "Software Developer",
    "Game Developer",
    "Full Stack Developer",
    "AI Engineer",
    "Security Tooling",
    "Next.js Developer",
    "Unity Developer",
    "Coimbatore",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: "website",
    url: canonicalUrl,
    siteName: "Sarveshwaran Krishnan — Portfolio",
    title,
    description,
    locale: "en_IN",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Sarveshwaran Krishnan — Software & Game Developer. I build systems that turn noise into signal.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@SarveshwaranK20",
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "darkreader-lock": "true",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090a0c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetBrainsMono.variable} bg-bg font-sans text-fg antialiased`}
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
