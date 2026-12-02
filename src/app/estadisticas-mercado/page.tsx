import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import MarketSeasonalityLab from "@/components/home/MarketSeasonalityLab";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { OG_DEFAULT, SITE_URL, ambient } from "@/lib/content";
import { getAllMarketStats, getWeeklyStatReports } from "@/lib/supabase";
import { getContextualAmazonProducts } from "@/lib/amazon";

export const revalidate = 300;

export const metadata: Metadata = {
  title:
    "Estadísticas Históricas Semanales y Mensuales: Dow Jones, Nasdaq, S&P 500 y SOX",
  description:
    "Laboratorio cuantitativo de estacionalidad bursátil: cuántas veces cerraron en positivo y en negativo el Nasdaq, Dow Jones, S&P 500 y el índice de semiconductores SOX en las últimas décadas.",
  alternates: { canonical: `${SITE_URL}/estadisticas-mercado/` },
};

export default async function EstadisticasMercadoPage() {
  const [stats, reports] = await Promise.all([
    getAllMarketStats(),
    getWeeklyStatReports(24),
  ]);
  const fallback = ambient("home-quant-almanac", OG_DEFAULT());
  const amz = getContextualAmazonProducts("trading-y-estacionalidad-bursatil");

  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Estadísticas Históricas de Mercado: Dow Jones, Nasdaq, S&P 500 y SOX",
          url: `${SITE_URL}/estadisticas-mercado/`,
          inLanguage: "es",
        }}
      />
      <main className="pt-[68px]">
        <section className="bg-[#051020] pt-8 pb-2 text-white">
          <div className="wrap">
            <Breadcrumbs
              dark
              items={[
                {
                  name: "Estadísticas de Mercado",
                  href: "/estadisticas-mercado/",
                },
              ]}
            />
          </div>
        </section>

        <MarketSeasonalityLab
          stats={stats}
          latestWeeklyReport={reports[0] || null}
        />

        <section className="py-16 bg-white">
          <div className="wrap">
            <span className="eyebrow">Archivo del Cron Semanal Dominical</span>
            <h2 className="section-title mt-2 text-fxink">
              Boletines estadísticos semanales publicados
            </h2>
            <p className="mt-2 max-w-2xl text-[var(--muted)]">
              Cada domingo nuestro motor cuantitativo genera un informe completo
              cruzando la semana entrante del calendario con hasta 50 años de historia
              en Wall Street.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reports.map((r) => (
                <article
                  key={r.id}
                  className="card spot group flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <Link
                      href={`/estadisticas-mercado/${r.slug}/`}
                      className="relative block aspect-[16/9] overflow-hidden bg-[#061325]"
                    >
                      <Image
                        src={r.featured_image || fallback}
                        alt={r.image_alt || r.title}
                        fill
                        sizes="(max-width:768px) 100vw, 390px"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-extrabold text-slate-950">
                        📊 Informe Cuantitativo
                      </span>
                    </Link>
                    <div className="p-5">
                      <h3 className="font-display text-xl font-extrabold text-fxink group-hover:text-fxblue transition">
                        <Link href={`/estadisticas-mercado/${r.slug}/`}>
                          {r.title}
                        </Link>
                      </h3>
                      {r.excerpt && (
                        <p className="mt-2 line-clamp-3 text-sm text-[var(--muted)]">
                          {r.excerpt}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t border-[var(--line)] flex justify-between text-xs font-bold text-fxblue">
                    <span>{r.read_time || "6 min lectura"}</span>
                    <Link
                      href={`/estadisticas-mercado/${r.slug}/`}
                      className="hover:underline"
                    >
                      Abrir informe →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <AmazonAffiliateBox
              variant="showcase"
              sectionTitle="Almanaques Bursátiles y Libros de Trading Cuantitativo en Amazon"
              sectionSubtitle="Las fuentes bibliográficas con las que operan los gestores sistemáticos en Wall Street."
              products={amz}
              source="estadisticas-hub"
            />
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
