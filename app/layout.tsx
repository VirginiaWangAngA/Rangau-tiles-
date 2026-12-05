import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Ceramic and porcelain tiles, sanitaryware, adhesives and grout for homes and contractors. Showroom in Ongata Rongai, delivering across Nairobi and Kenya.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rangautiles.com"),
  title: {
    default: "Rangau Tiles and Sanitaryware | Tiles & Sanitaryware in Rongai, Nairobi",
    template: "%s | Rangau Tiles and Sanitaryware",
  },
  description: DESCRIPTION,
  keywords: [
    "tiles in Kenya", "ceramic tiles", "porcelain tiles", "floor tiles", "wall tiles", "bathroom tiles",
    "kitchen tiles", "sanitaryware", "tile adhesive", "grout", "Rongai tiles", "Nairobi tiles", "Rangau Tiles",
  ],
  alternates: { canonical: "/" },
  icons: { icon: "/Rangau_1200x1200.ico" },
  verification: { google: "_tFuWxvoQft8N9tJOfbjiVt-6FJPq1f1BHJGqqk311s" },
  openGraph: {
    title: "Rangau Tiles and Sanitaryware",
    description: DESCRIPTION,
    url: "/",
    siteName: "Rangau Tiles and Sanitaryware Limited",
    locale: "en_KE",
    type: "website",
    images: [{ url: "/Rangau-logo.png", alt: "Rangau Tiles and Sanitaryware logo" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Rangau Tiles and Sanitaryware Limited",
              "url": "https://rangautiles.com",
              "logo": "https://rangautiles.com/Rangau-logo.png",
              "description": "Supplier of high-quality ceramic tiles, porcelain tiles, and modern sanitaryware for residential and commercial projects in Nairobi, Rongai, and across Kenya.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "OleKasasi, OngataRongai",
                "addressLocality": "Nairobi",
                "addressCountry": "KE"
              },
              "areaServed": ["Nairobi", "Rongai", "Kenya"]
            }),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
