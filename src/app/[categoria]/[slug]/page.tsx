import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  OG_DEFAULT,
  SITE_URL,
  absolute,
  getAllContent,
  getArticle,
} from "@/lib/content";

export function generateStaticParams() {
  return getAllContent()
    .filter((a) => !a.isPillar)
    .map((a) => ({ categoria: a.pillar, slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string; slug: string }>;
}): Promise<Metadata> {
  const { categoria, slug } = await params;
  const a = getArticle(categoria, slug);
  if (!a) return {};
  const url = `${SITE_URL}${a.path}`;
  return {
    title: a.seoTitle,
    description: a.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: a.seoTitle,
      description: a.metaDescription,
      publishedTime: a.datePublished,
      modifiedTime: a.dateModified,
      images: [
        {
          url: a.imageUrl ? absolute(a.imageUrl) : absolute(OG_DEFAULT()),
          width: 1200,
          height: 675,
          alt: a.image.alt,
        },
      ],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ categoria: string; slug: string }>;
}) {
  const { categoria, slug } = await params;
  const a = getArticle(categoria, slug);
  if (!a) notFound();
  return <ArticleLayout a={a} />;
}
