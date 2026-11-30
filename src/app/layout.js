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

export const metadata = {
  metadataBase: new URL("https://image-k-format.vercel.app"),
  title: {
    default: "ImageKFormat — Every image, the right format",
    template: "%s — ImageKFormat",
  },
  description,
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
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "ImageKFormat — Every image, the right format",
    description,
    url: "https://image-k-format.vercel.app",
    siteName: "ImageKFormat",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "ImageKFormat image conversion studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ImageKFormat — Every image, the right format",
    description,
    images: ["/logo.png"],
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
        {children}
      </body>
    </html>
  );
}
