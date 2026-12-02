import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ReadingProgress from "@/components/ReadingProgress";
import ClientEffects from "@/components/ClientEffects";
import ArticleBody from "@/components/ArticleBody";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import {
  LEGAL_LOCATION,
  LEGAL_OWNER,
  OG_DEFAULT,
  SITE_URL,
  absolute,
  ambient,
  type Block,
} from "@/lib/content";
import { getLivePostBySlug } from "@/lib/supabase";
import { getProductsByIds } from "@/lib/amazon";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getLivePostBySlug(slug, "weekly_stats");
  if (!post) return { title: "Informe no encontrado" };
  const url = `${SITE_URL}/estadisticas-mercado/${post.slug}/`;
  const img = post.featured_image || absolute(OG_DEFAULT());
  return {
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt || post.title,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt || post.title,
      publishedTime: post.published_at,
      images: [{ url: img, width: 1024, height: 1024, alt: post.image_alt || post.title }],
    },
  };
}

export default async function EstadisticaSemanalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getLivePostBySlug(slug, "weekly_stats");
  if (!post) notFound();

  const amzProducts = getProductsByIds(post.amazon_product_ids || []);
  const url = `${SITE_URL}/estadisticas-mercado/${post.slug}/`;
  const img = post.featured_image || ambient("home-quant-almanac", OG_DEFAULT());

  return (
    <>
      <ReadingProgress />
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.meta_description || post.excerpt || post.title,
          image: [absolute(img)],
          datePublished: post.published_at,
          dateModified: post.published_at,
          author: { "@id": `${SITE_URL}/#carlos` },
          publisher: { "@id": `${SITE_URL}/#org` },
          mainEntityOfPage: url,
          inLanguage: "es",
        }}
      />
      <main className="pt-[68px]">
        <section className="bg-gradient-to-b from-fxsky via-white to-white py-10">
          <div className="wrap">
            <Breadcrumbs
              items={[
                {
                  name: "Estadísticas de Mercado",
                  href: "/estadisticas-mercado/",
                },
                {
                  name: post.title,
                  href: `/estadisticas-mercado/${post.slug}/`,
                },
              ]}
            />
            <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
              <div>
                <span className="eyebrow">
                  Boletín Estadístico Semanal · Dow · Nasdaq · SPX · SOX
                </span>
                <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] text-fxink">
                  {post.title}
                </h1>
                {Array.isArray(post.quick_takeaways) &&
                  post.quick_takeaways.length > 0 && (
                    <div className="mt-6 rounded-2xl border-l-4 border-fxlime bg-white p-5 shadow-sm">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-fxblue">
                        Resumen Cuantitativo de la Semana
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-fxink">
                        {post.quick_takeaways.map((t, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-extrabold text-fxlime">▸</span>
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>

              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl bg-[#061325] border border-[var(--line)]">
                <Image
                  src={img}
                  alt={post.image_alt || post.title}
                  fill
                  priority
                  sizes="(max-width:1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="wrap grid grid-cols-1 gap-12 pb-16 lg:grid-cols-[minmax(0,1fr)_310px]">
          <article className="min-w-0">
            <ArticleBody
              blocks={(post.blocks || []) as Block[]}
              source={post.slug}
            />

            <AmazonAffiliateBox
              variant="showcase"
              sectionTitle="Libros de Estacionalidad y Equipamiento para Traders en Amazon"
              sectionSubtitle="Referencias clave para profundizar en series históricas y ejecución disciplinada."
              products={amzProducts}
              source={`weekly-${post.slug}`}
            />

            <section className="mt-10 rounded-3xl border border-[var(--line)] bg-slate-50 p-6 text-xs text-[var(--muted)]">
              <p className="font-display text-sm font-bold text-fxink">
                Aviso Metodológico ({LEGAL_OWNER} · {LEGAL_LOCATION})
              </p>
              <p className="mt-1">
                Las estadísticas históricas describen la frecuencia de cierres
                pasados y no garantizan el comportamiento futuro de ningún índice o
                acción.
              </p>
            </section>
          </article>

          <aside className="space-y-6">
            <AmazonAffiliateBox
              variant="sidebar"
              sectionTitle="Top Quant Amazon"
              sectionSubtitle=""
              products={amzProducts}
              source={`weekly-${post.slug}`}
            />
            <div className="rounded-2xl border border-[var(--line)] bg-fxsky p-5 text-xs">
              <p className="font-display text-sm font-extrabold text-fxink">
                Explorar los 12 Meses
              </p>
              <p className="mt-1 text-[var(--muted)]">
                Compara Noviembre vs. Diciembre, vencimientos OpEx y el Ciclo
                Presidencial en el simulador interactivo.
              </p>
              <Link
                href="/estadisticas-mercado/"
                className="btn btn-buy mt-3 w-full text-xs !py-2.5"
              >
                Abrir Simulador →
              </Link>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
