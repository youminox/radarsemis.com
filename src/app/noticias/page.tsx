import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { OG_DEFAULT, SITE_URL, ambient } from "@/lib/content";
import { getRecentSemiconductorNews } from "@/lib/supabase";
import { getContextualAmazonProducts } from "@/lib/amazon";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Últimas Noticias de Empresas de Semiconductores en Bolsa",
  description:
    "Cobertura diaria de acciones de semiconductores (NVIDIA, TSMC, ASML, AMD, Broadcom, Micron, Applied Materials): 6 crónicas diarias enfocadas en traders e inversores.",
  alternates: { canonical: `${SITE_URL}/noticias/` },
};

function fmtLima(iso: string) {
  try {
    return new Date(iso).toLocaleString("es-PE", {
      timeZone: "America/Lima",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default async function NoticiasHubPage() {
  const news = await getRecentSemiconductorNews(48);
  const fallback = ambient("home-hero-semis", OG_DEFAULT());
  const amz = getContextualAmazonProducts("empresas-semiconductores");

  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Noticias de Empresas de Semiconductores — RadarSemis.com",
          url: `${SITE_URL}/noticias/`,
          inLanguage: "es",
        }}
      />
      <main className="pt-[68px]">
        <section className="bg-gradient-to-b from-[#051224] via-[#09203a] to-[#06182c] py-14 text-white">
          <div className="wrap">
            <Breadcrumbs
              dark
              items={[{ name: "Noticias de Semiconductores", href: "/noticias/" }]}
            />
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
                ● En Vivo · 6 Publicaciones Diarias
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200">
                Edición Mañana 07:00 · Edición Tarde 16:30 (Lima / NY)
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold max-w-4xl">
              Sala de Redacción: Empresas de Semiconductores y Catalizadores en Wall Street
            </h1>
            <p className="mt-3 max-w-3xl text-white/75 text-base sm:text-lg">
              Seguimiento continuo de resultados trimestrales, pedidos de litografía EUV,
              capacidad CoWoS, memoria HBM y regulaciones geopolíticas con lectura directa
              para operadores e inversores.
            </p>
          </div>
        </section>

        <section className="py-14 bg-white">
          <div className="wrap">
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {news.map((n) => (
                <article
                  key={n.id}
                  className="card spot group flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <Link
                      href={`/noticias/${n.slug}/`}
                      className="relative block aspect-[16/9] overflow-hidden bg-[#061325]"
                    >
                      <Image
                        src={n.featured_image || fallback}
                        alt={n.image_alt || n.title}
                        fill
                        sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 390px"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5">
                        {n.ticker && (
                          <span className="rounded-full bg-[#051224]/90 px-2.5 py-1 font-display text-xs font-extrabold text-amber-300 border border-white/15">
                            ${n.ticker}
                          </span>
                        )}
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                            n.sentiment === "bullish"
                              ? "bg-emerald-500 text-slate-950"
                              : n.sentiment === "bearish"
                              ? "bg-rose-500 text-white"
                              : "bg-sky-500 text-slate-950"
                          }`}
                        >
                          {n.sentiment === "bullish"
                            ? "▲ Alcista"
                            : n.sentiment === "bearish"
                            ? "▼ Bajista"
                            : "◆ Neutral"}
                        </span>
                      </div>
                    </Link>

                    <div className="p-5">
                      <p className="text-xs text-[var(--muted)]">
                        {fmtLima(n.published_at)} · {n.subsector || "Semiconductores"}
                      </p>
                      <h2 className="mt-2 font-display text-xl font-extrabold leading-snug text-fxink group-hover:text-fxblue transition">
                        <Link href={`/noticias/${n.slug}/`}>{n.title}</Link>
                      </h2>
                      {n.excerpt && (
                        <p className="mt-2 line-clamp-3 text-sm text-[var(--muted)]">
                          {n.excerpt}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[var(--line)] flex items-center justify-between text-xs font-bold text-fxblue">
                    <span>{n.read_time || "4 min lectura"}</span>
                    <Link href={`/noticias/${n.slug}/`} className="hover:underline">
                      Leer análisis →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <AmazonAffiliateBox
              variant="showcase"
              sectionTitle="Recursos Esenciales en Amazon para Operadores de Semiconductores"
              sectionSubtitle="Bibliografía de referencia y equipamiento de escritorio recomendado por nuestra mesa editorial."
              products={amz}
              source="noticias-hub"
            />
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
