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
import {
  getLivePostBySlug,
  getRecentSemiconductorNews,
} from "@/lib/supabase";
import { getProductsByIds } from "@/lib/amazon";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getLivePostBySlug(slug, "news");
  if (!post) return { title: "Noticia no encontrada" };
  const url = `${SITE_URL}/noticias/${post.slug}/`;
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

export default async function NoticiaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getLivePostBySlug(slug, "news");
  if (!post) notFound();

  const recent = (await getRecentSemiconductorNews(6)).filter(
    (r) => r.slug !== post.slug
  );
  const amzProducts = getProductsByIds(post.amazon_product_ids || []);
  const url = `${SITE_URL}/noticias/${post.slug}/`;
  const fallbackImg = ambient("home-hero-semis", OG_DEFAULT());
  const img = post.featured_image || fallbackImg;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "NewsArticle",
      "@id": `${url}#news`,
      headline: post.title,
      description: post.meta_description || post.excerpt || post.title,
      image: [absolute(img)],
      datePublished: post.published_at,
      dateModified: post.published_at,
      author: { "@id": `${SITE_URL}/#carlos` },
      publisher: { "@id": `${SITE_URL}/#org` },
      mainEntityOfPage: url,
      inLanguage: "es",
    },
  ];

  if (Array.isArray(post.faqs) && post.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <Header />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />
      <main className="pt-[68px]">
        <section className="bg-gradient-to-b from-fxsky via-white to-white py-10">
          <div className="wrap">
            <Breadcrumbs
              items={[
                { name: "Noticias de Semiconductores", href: "/noticias/" },
                { name: post.title, href: `/noticias/${post.slug}/` },
              ]}
            />
            <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {post.ticker && (
                    <span className="rounded-full bg-[#061529] px-3 py-1 font-display text-xs font-extrabold text-amber-300">
                      Ticker: ${post.ticker}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                      post.sentiment === "bullish"
                        ? "bg-emerald-500/15 text-emerald-800"
                        : post.sentiment === "bearish"
                        ? "bg-rose-500/15 text-rose-800"
                        : "bg-sky-500/15 text-sky-900"
                    }`}
                  >
                    {post.sentiment === "bullish"
                      ? "▲ Lectura Alcista"
                      : post.sentiment === "bearish"
                      ? "▼ Riesgo / Bajista"
                      : "◆ Impacto Neutral"}
                  </span>
                  {post.subsector && (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {post.subsector}
                    </span>
                  )}
                </div>

                <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] text-fxink">
                  {post.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
                  <span>
                    Mesa Editorial · <strong>{LEGAL_OWNER}</strong>
                  </span>
                  <span>·</span>
                  <time dateTime={post.published_at}>
                    {new Date(post.published_at).toLocaleString("es-PE", {
                      timeZone: "America/Lima",
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    (Lima)
                  </time>
                  <span>·</span>
                  <span>{post.read_time || "4 min lectura"}</span>
                </div>

                {Array.isArray(post.quick_takeaways) &&
                  post.quick_takeaways.length > 0 && (
                    <div className="mt-6 rounded-2xl border-l-4 border-fxlime bg-white p-5 shadow-sm">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-fxblue">
                        Claves Rápidas para el Inversor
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
              variant="inline"
              sectionTitle="Recurso Recomendado en Amazon"
              sectionSubtitle="Equipos y lecturas clave para operar el sector semiconductores."
              products={amzProducts}
              source={`news-${post.slug}`}
            />

            {Array.isArray(post.faqs) && post.faqs.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-fxink">
                  Preguntas frecuentes del mercado
                </h2>
                <div className="mt-4 space-y-3">
                  {post.faqs.map((f, idx) => (
                    <details key={idx} className="card group p-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base sm:text-lg font-bold">
                        <span>{f.q}</span>
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-fxsky text-fxblue group-open:rotate-45 transition">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">
                        {f.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-10 rounded-3xl border border-[var(--line)] bg-slate-50 p-6 text-xs text-[var(--muted)] leading-relaxed">
              <p className="font-display text-sm font-bold text-fxink">
                Nota Editorial y Descargo Financiero ({LEGAL_OWNER} · {LEGAL_LOCATION})
              </p>
              <p className="mt-1">
                Esta crónica periodística se elabora con fines estrictamente
                informativos para lectores interesados en el sector de
                semiconductores. No constituye recomendación personalizada de
                inversión ni asesoramiento bursátil.
              </p>
            </section>
          </article>

          <aside className="space-y-6">
            <AmazonAffiliateBox
              variant="sidebar"
              sectionTitle="Selección Amazon"
              sectionSubtitle=""
              products={amzProducts}
              source={`news-${post.slug}`}
            />

            <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
              <p className="font-display text-base font-extrabold text-fxink">
                Otras noticias del día
              </p>
              <div className="mt-3 space-y-3">
                {recent.slice(0, 4).map((r) => (
                  <Link
                    key={r.id}
                    href={`/noticias/${r.slug}/`}
                    className="block rounded-xl border border-[var(--line)] p-3 hover:border-fxblue transition"
                  >
                    {r.ticker && (
                      <span className="text-[10px] font-extrabold text-fxblue">
                        ${r.ticker}
                      </span>
                    )}
                    <p className="font-display text-xs font-bold text-fxink line-clamp-2 mt-0.5">
                      {r.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
