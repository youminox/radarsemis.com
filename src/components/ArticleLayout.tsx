import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ArticleBody from "./ArticleBody";
import ArticleCard from "./ArticleCard";
import AmazonAffiliateBox from "./AmazonAffiliateBox";
import ClientEffects from "./ClientEffects";
import ReadingProgress from "./ReadingProgress";
import { slugify, stripMd } from "./Inline";
import type { Article } from "@/lib/content";
import {
  SITE_URL,
  OG_DEFAULT,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  absolute,
  getArticlesIn,
  getByPath,
  getCategory,
} from "@/lib/content";
import { getContextualAmazonProducts } from "@/lib/amazon";

const fmt = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function ArticleLayout({ a }: { a: Article }) {
  const cat = getCategory(a.pillar)!;
  const url = `${SITE_URL}${a.path}`;
  const h2s = a.blocks.filter((b) => b.type === "h2") as {
    type: "h2";
    text: string;
  }[];
  const steps = a.blocks.find((b) => b.type === "steps") as
    | { type: "steps"; items: { name: string; text: string }[] }
    | undefined;
  const related = a.related
    .map((p) => getByPath(p))
    .filter(Boolean) as Article[];
  const children = a.isPillar ? getArticlesIn(a.pillar) : [];
  const crumbs = a.isPillar
    ? [{ name: cat.name, href: `/${cat.slug}/` }]
    : [
        { name: cat.name, href: `/${cat.slug}/` },
        { name: a.title, href: a.path },
      ];
  const image = a.imageUrl ? absolute(a.imageUrl) : absolute(OG_DEFAULT());
  const amazonProducts = getContextualAmazonProducts(a.pillar, a.slug, a.title);

  // Split blocks so we can inject an inline Amazon box midway through the article
  const h2Indices = a.blocks
    .map((b, idx) => (b.type === "h2" ? idx : -1))
    .filter((idx) => idx >= 0);
  const splitIdx = h2Indices.length >= 3 ? h2Indices[2] : Math.ceil(a.blocks.length * 0.55);
  const blocksTop = a.blocks.slice(0, splitIdx);
  const blocksBottom = a.blocks.slice(splitIdx);

  const isComparison =
    a.pillar === "comparativas-acciones-chips" || /\bvs\b|comparativa/i.test(a.title);

  const graph: Record<string, unknown>[] = [
    {
      "@type": a.isPillar ? "CollectionPage" : "Article",
      "@id": `${url}#article`,
      ...(a.isPillar ? { name: a.title } : { headline: a.title }),
      description: a.metaDescription,
      image,
      inLanguage: "es",
      datePublished: a.datePublished,
      dateModified: a.dateModified,
      author: { "@id": `${SITE_URL}/#carlos` },
      publisher: { "@id": `${SITE_URL}/#org` },
      mainEntityOfPage: url,
      ...(a.isPillar
        ? {
            hasPart: children.slice(0, 40).map((c) => ({
              "@type": "Article",
              headline: c.title,
              url: `${SITE_URL}${c.path}`,
            })),
          }
        : {}),
    },
  ];

  if (a.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: a.faqs.map((f) => ({
        "@type": "Question",
        name: stripMd(f.q),
        acceptedAnswer: { "@type": "Answer", text: stripMd(f.a) },
      })),
    });
  }

  if (steps) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: a.title,
      image,
      step: steps.items.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: stripMd(s.text),
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <Header />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />
      <main className="pt-[68px]">
        <section className="relative overflow-hidden bg-gradient-to-b from-fxsky via-white to-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-400/12 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-fxblue/10 blur-3xl" />
          <div className="wrap relative pb-10 pt-10">
            <Breadcrumbs items={crumbs} />
            <div
              className={`mt-6 grid items-center gap-10 ${
                a.imageUrl ? "lg:grid-cols-[1.15fr_1fr]" : ""
              }`}
            >
              <div>
                <Link href={`/${cat.slug}/`} className="eyebrow hover:underline">
                  {a.isPillar ? `Guía Principal · ${cat.name}` : cat.name}
                </Link>
                <h1 className="mt-3 text-[2rem] font-extrabold leading-[1.06] sm:text-5xl text-fxink">
                  {a.title}
                </h1>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--muted)]">
                  <span>
                    Por{" "}
                    <Link
                      href="/sobre-nosotros/"
                      className="font-semibold text-fxink hover:text-fxblue"
                    >
                      {LEGAL_OWNER}
                    </Link>
                  </span>
                  <span aria-hidden>·</span>
                  <time dateTime={a.dateModified}>
                    Actualizado el {fmt(a.dateModified)}
                  </time>
                  <span aria-hidden>·</span>
                  <span>{a.readingMinutes || 7} min de lectura</span>
                </div>
                <div className="mt-6 rounded-2xl border-l-4 border-fxlime bg-white p-5 shadow-[0_10px_40px_-25px_rgba(0,80,130,0.45)]">
                  <p className="text-xs font-bold uppercase tracking-wider text-fxblue">
                    Síntesis Ejecutiva
                  </p>
                  <p className="mt-1.5 text-[1.03rem] leading-relaxed text-fxink">
                    {stripMd(a.quickAnswer)}
                  </p>
                </div>
              </div>
              {a.imageUrl && (
                <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-2xl border border-[var(--line)] bg-[#061325]">
                  <Image
                    src={a.imageUrl}
                    alt={a.image.alt}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="wrap grid grid-cols-1 gap-12 pb-12 lg:grid-cols-[minmax(0,1fr)_310px]">
          <article className="min-w-0">
            {h2s.length > 2 && (
              <details className="toc mb-6 rounded-2xl border border-[var(--line)] p-4 text-sm lg:hidden">
                <summary className="cursor-pointer font-display font-bold text-fxink">
                  Índice del análisis
                </summary>
                <ol className="mt-3 space-y-2">
                  {h2s.map((h) => (
                    <li key={h.text}>
                      <a href={`#${slugify(h.text)}`}>{stripMd(h.text)}</a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {a.isTransactional && (
              <AmazonAffiliateBox
                variant={isComparison ? "vs" : "verdict"}
                sectionTitle={`Selección Destacada para ${cat.shortName}`}
                sectionSubtitle="Equipos y recursos con mejor relación rendimiento/precio verificados en Amazon."
                products={amazonProducts}
                source={a.slug}
              />
            )}

            <ArticleBody blocks={blocksTop} source={a.slug} />

            <AmazonAffiliateBox
              variant="inline"
              sectionTitle="Recurso Recomendado en Amazon"
              sectionSubtitle="Complementa tu análisis con hardware y bibliografía especializada."
              products={amazonProducts}
              source={a.slug}
            />

            {blocksBottom.length > 0 && (
              <ArticleBody blocks={blocksBottom} source={`${a.slug}-b`} />
            )}

            {a.isPillar && children.length > 0 && (
              <section className="mt-14">
                <h2
                  className="font-display text-3xl font-extrabold text-fxink"
                  id="todas-las-guias"
                >
                  Todos los análisis de {cat.name} ({children.length})
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {children.map((c) => (
                    <ArticleCard key={c.path} a={c} />
                  ))}
                </div>
              </section>
            )}

            {a.faqs?.length > 0 && (
              <section className="mt-14" aria-labelledby="faq">
                <h2 id="faq" className="font-display text-3xl font-extrabold">
                  Preguntas frecuentes
                </h2>
                <div className="mt-5 space-y-3">
                  {a.faqs.map((f) => (
                    <details key={f.q} className="card group p-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                        {stripMd(f.q)}
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fxsky text-fxblue transition group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-[var(--muted)] leading-relaxed">
                        {stripMd(f.a)}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <AmazonAffiliateBox
              variant="showcase"
              sectionTitle="Herramientas, Hardware IA y Libros Recomendados en Amazon"
              sectionSubtitle="Selección curada para inversores del sector semiconductores, analistas cuantitativos y estaciones de trading."
              products={amazonProducts}
              source={a.slug}
            />

            {a.sources && a.sources.length > 0 && (
              <section className="mt-10 rounded-2xl bg-fxsky/70 p-6 text-sm">
                <h2 className="font-display text-lg font-bold">
                  Fuentes institucionales y referencias técnicas
                </h2>
                <ul className="mt-3 space-y-1.5">
                  {a.sources.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener nofollow"
                        className="text-fxblue hover:underline"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="mt-10 flex flex-col sm:flex-row gap-5 rounded-3xl border border-[var(--line)] bg-slate-50/60 p-6">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#05152b] via-fxblue to-emerald-600 font-display text-xl font-extrabold text-white">
                CL
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-fxbluedeep">
                  Dirección Editorial &amp; Transparencia
                </p>
                <p className="font-display text-lg font-bold text-fxink">
                  {`Editado por ${LEGAL_OWNER} · ${LEGAL_LOCATION}`}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)] leading-relaxed">
                  Análisis elaborado bajo criterios de rigor técnico e
                  independencia editorial en RadarSemis.com. Este artículo es
                  estrictamente informativo y educativo; no constituye
                  asesoramiento financiero ni recomendación de compra o venta de
                  acciones o ETFs. Como Afiliado de Amazon, percibimos
                  comisiones por compras adscritas sin sobrecoste para el
                  lector.{" "}
                  <Link
                    href="/politica-editorial/"
                    className="text-fxblue font-semibold hover:underline"
                  >
                    Política editorial
                  </Link>
                </p>
              </div>
            </section>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              {h2s.length > 2 && (
                <nav
                  className="toc rounded-2xl border border-[var(--line)] bg-white p-5 text-sm"
                  aria-label="Contenido"
                >
                  <p className="mb-3 font-display font-bold text-fxink">
                    En este análisis
                  </p>
                  <ol className="space-y-2">
                    {h2s.map((h) => (
                      <li key={h.text}>
                        <a href={`#${slugify(h.text)}`}>{stripMd(h.text)}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <AmazonAffiliateBox
                variant="sidebar"
                sectionTitle="Top Amazon"
                sectionSubtitle=""
                products={amazonProducts}
                source={a.slug}
              />

              <div className="rounded-2xl border border-[var(--line)] bg-fxsky/70 p-4 text-xs">
                <p className="font-display font-extrabold text-fxink text-sm">
                  🔴 Radar en Tiempo Real
                </p>
                <p className="mt-1 text-[var(--muted)]">
                  Revisa las 6 crónicas diarias de semiconductores y el sesgo
                  estadístico semanal del Nasdaq y SOX.
                </p>
                <div className="mt-3 grid gap-2">
                  <Link
                    href="/noticias/"
                    className="rounded-xl bg-white px-3 py-2 font-bold text-fxink border border-[var(--line)] hover:border-fxblue transition text-center"
                  >
                    Ir a Noticias en Vivo →
                  </Link>
                  <Link
                    href="/estadisticas-mercado/"
                    className="rounded-xl bg-emerald-600 px-3 py-2 font-bold text-white hover:bg-emerald-700 transition text-center"
                  >
                    Ver Estadística Semanal →
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="bg-fxsky py-16">
            <div className="wrap">
              <h2 className="font-display text-3xl font-extrabold text-fxink">
                Análisis relacionados del ecosistema
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {related.slice(0, 4).map((r) => (
                  <ArticleCard key={r.path} a={r} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <ClientEffects stickySource={`${a.slug}-sticky`} />
    </>
  );
}
