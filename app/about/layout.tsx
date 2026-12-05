import type { Metadata } from "next";

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "About Us: Tile Supplier in Rongai",
  description: "Rangau Tiles and Sanitaryware supplies tiles, cement, adhesives, grout and sanitaryware to homes and contractors in Nairobi, Ongata Rongai and across Kenya.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Us: Tile Supplier in Rongai", description: "Rangau Tiles and Sanitaryware supplies tiles, cement, adhesives, grout and sanitaryware to homes and contractors in Nairobi, Ongata Rongai and across Kenya.", url: "/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
