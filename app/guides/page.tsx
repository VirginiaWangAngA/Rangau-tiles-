import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Tile and Sanitaryware Buying Guides",
  description:
    "Practical guides for buying tiles, cement, adhesives and sanitaryware in Nairobi and Rongai: measuring, choosing ceramic or porcelain, kitchen and bathroom ideas.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 pb-12 pt-28 text-gray-700 leading-relaxed">
        <h1 className="mb-4 text-3xl font-extrabold text-black md:text-4xl">Tile and Sanitaryware Buying Guides</h1>
        <p className="mb-10 text-lg">
          Straight answers to the questions customers ask us at the showroom: how many tiles to buy, ceramic or porcelain,
          which adhesive and cement to use, and what suits a modern kitchen or bathroom.
        </p>
        <ul className="grid gap-6 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <li key={guide.slug} className="rounded-lg border p-6 transition hover:border-blue-600">
              <h2 className="mb-2 text-lg font-bold text-black">
                <Link href={`/guides/${guide.slug}`} className="hover:text-blue-700">
                  {guide.question}
                </Link>
              </h2>
              <p className="text-sm">{guide.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </>
  );
}
