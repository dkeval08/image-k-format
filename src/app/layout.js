import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Convert JPEG, PNG, WebP and AVIF, optimise for the web, resize with intent and remove backgrounds — one clean studio, no sign-up.";

const siteUrl = "https://image-k-format.vercel.app";
const socialImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "ImageKFormat — convert, resize, optimise and remove backgrounds in one studio",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ImageKFormat — Every image, the right format",
    template: "%s — ImageKFormat",
  },
  description,
  applicationName: "ImageKFormat",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "image converter",
    "format converter",
    "JPEG to PNG",
    "PNG to WebP",
    "AVIF converter",
    "image optimisation",
    "background remover",
    "resize image",
    "free image tools",
    "online converter",
  ],
  authors: [{ name: "Keval Dhandhukiya" }],
  creator: "Keval Dhandhukiya",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "32x32 48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "ImageKFormat — Every image, the right format",
    description,
    url: siteUrl,
    siteName: "ImageKFormat",
    images: [socialImage],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ImageKFormat — Every image, the right format",
    description,
    images: [socialImage],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ImageKFormat",
  url: siteUrl,
  description,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  logo: `${siteUrl}/icon-512.png`,
  image: `${siteUrl}/opengraph-image.png`,
  codeRepository: "https://github.com/dkeval08/image-k-format",
  author: {
    "@type": "Person",
    name: "Keval Dhandhukiya",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export const viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${instrument.variable} ${jetbrains.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
