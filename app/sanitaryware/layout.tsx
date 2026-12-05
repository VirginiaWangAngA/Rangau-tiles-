import type { Metadata } from "next";

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Tiles & Sanitaryware Catalogue",
  description: "Browse wall and floor tiles from 30x30 to 120x240, toilets, basins, adhesives and grout at Rangau Tiles and Sanitaryware, Ongata Rongai, Nairobi.",
  alternates: { canonical: "/sanitaryware" },
  openGraph: { title: "Tiles & Sanitaryware Catalogue", description: "Browse wall and floor tiles from 30x30 to 120x240, toilets, basins, adhesives and grout at Rangau Tiles and Sanitaryware, Ongata Rongai, Nairobi.", url: "/sanitaryware" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
