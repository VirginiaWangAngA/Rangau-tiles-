import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GUIDES } from "@/lib/guides";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};
  const url = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { title: guide.title, description: guide.description, url, type: "article" },
  };
}

/** Guide text: [text](/path) becomes a link. */
function rich(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? (
      <Link key={i} href={link[2]} className="text-blue-700 underline underline-offset-2 hover:text-blue-900">
        {link[1]}
      </Link>
    ) : (
      part
    );
  });
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <Navbar />
      <article className="mx-auto max-w-3xl px-4 pb-12 pt-28 text-gray-700 leading-relaxed">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>
        </nav>
        <h1 className="mb-6 text-3xl font-extrabold text-black md:text-4xl">{guide.question}</h1>
        <p className="mb-10 border-l-4 border-blue-600 pl-5 text-lg text-gray-800">{rich(guide.answer)}</p>

        {guide.sections.map((section) => (
          <section key={section.heading} className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-black">{section.heading}</h2>
            {section.paragraphs?.map((paragraph, i) => (
              <p key={i} className="mb-4">
                {rich(paragraph)}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-6">
                {section.bullets.map((bullet, i) => (
                  <li key={i}>{rich(bullet)}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mb-12 rounded-lg bg-blue-50 p-6">
          <h2 className="mb-2 text-xl font-bold text-black">Ask us</h2>
          <p className="mb-4">
            Call <a href="tel:0117263212" className="font-medium text-blue-700 underline">0117 263 212</a>, email{" "}
            <a href="mailto:rangautiles@gmail.com" className="font-medium text-blue-700 underline">
              rangautiles@gmail.com
            </a>{" "}
            or visit our showroom in Ongata Rongai for prices and advice.
          </p>
          <Link href="/contactus" className="inline-block rounded-md bg-blue-700 px-5 py-2 font-medium text-white hover:bg-blue-800">
            Contact us
          </Link>
        </section>

        <nav aria-labelledby="more-guides" className="border-t pt-8">
          <h2 id="more-guides" className="mb-4 text-xl font-bold text-black">
            More buying guides
          </h2>
          <ul className="space-y-2">
            {others.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="text-blue-700 hover:underline">
                  {g.question}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
      <Footer />
    </>
  );
}
