import type { Metadata } from "next";

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Contact Our Rongai Showroom",
  description: "Call, email or visit Rangau Tiles and Sanitaryware in Ongata Rongai for tiles, sanitaryware, cement and adhesives. We deliver across Nairobi and Kenya.",
  alternates: { canonical: "/contactus" },
  openGraph: { title: "Contact Our Rongai Showroom", description: "Call, email or visit Rangau Tiles and Sanitaryware in Ongata Rongai for tiles, sanitaryware, cement and adhesives. We deliver across Nairobi and Kenya.", url: "/contactus" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
