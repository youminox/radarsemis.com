import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import {
  OG_DEFAULT,
  SITE_URL,
  absolute,
  getArticlesIn,
  getCategories,
  getCategory,
  getPillar,
} from "@/lib/content";

export function generateStaticParams() {
  return getCategories().map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const cat = getCategory(categoria);
  if (!cat) return {};
  const p = getPillar(categoria);
  const url = `${SITE_URL}/${cat.slug}/`;
  return {
    title: p?.seoTitle || `${cat.name}: Guías y Análisis`,
    description: p?.metaDescription || cat.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: p?.seoTitle || cat.name,
      description: p?.metaDescription || cat.description,
      images: [
        {
          url: p?.imageUrl ? absolute(p.imageUrl) : absolute(OG_DEFAULT()),
          width: 1200,
          height: 675,
          alt: p?.image.alt || cat.name,
        },
      ],
    },
  };
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const cat = getCategory(categoria);
  if (!cat) notFound();

  const pillar = getPillar(categoria);
  if (pillar) {
    return <ArticleLayout a={pillar} />;
  }

  const children = getArticlesIn(categoria);
  return (
    <>
      <Header />
      <main className="pt-[68px] py-14">
        <div className="wrap">
          <Breadcrumbs items={[{ name: cat.name, href: `/${cat.slug}/` }]} />
          <h1 className="mt-4 font-display text-4xl font-extrabold text-fxink">
            {cat.name}
          </h1>
          <p className="mt-2 max-w-2xl text-[var(--muted)]">{cat.description}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((a) => (
              <ArticleCard key={a.path} a={a} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
