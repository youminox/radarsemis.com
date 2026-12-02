import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReadingProgress from "@/components/ReadingProgress";
import ClientEffects from "@/components/ClientEffects";
import SplitHeading from "@/components/SplitHeading";
import ArticleCard from "@/components/ArticleCard";
import OpenChatButton from "@/components/OpenChatButton";
import { JsonLd } from "@/components/Breadcrumbs";
import Hero from "@/components/home/Hero";
import LiveNewsDesk from "@/components/home/LiveNewsDesk";
import MarketSeasonalityLab from "@/components/home/MarketSeasonalityLab";
import ScrollStory from "@/components/home/ScrollStory";
import SiliconCycleSvg from "@/components/home/SiliconCycleSvg";
import SemisEcosystemOrbit, {
  type OrbitItem,
} from "@/components/home/SemisEcosystemOrbit";
import IndustryCounters, {
  type CounterMetric,
} from "@/components/home/IndustryCounters";
import TraderInvestorSlider from "@/components/home/TraderInvestorSlider";
import CatalystsCarousel, {
  type CatalystSlide,
} from "@/components/home/CatalystsCarousel";
import AmazonHardwareHub from "@/components/home/AmazonHardwareHub";
import {
  OG_DEFAULT,
  SITE_URL,
  ambient,
  getAllContent,
  getCategories,
  safeHref,
} from "@/lib/content";
import {
  getAllMarketStats,
  getRecentSemiconductorNews,
  getWeeklyStatReports,
} from "@/lib/supabase";

export const revalidate = 300;

export const metadata: Metadata = {
  title:
    "RadarSemis.com · Noticias de Semiconductores, Estadística Nasdaq/Dow y Hardware IA",
  description:
    "Portal líder en español sobre acciones de semiconductores (NVIDIA, TSMC, ASML, AMD, Micron), estadísticas históricas semanales y mensuales de Dow Jones, Nasdaq y SOX, y equipamiento IA y de trading en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title:
      "RadarSemis.com · Noticias Diarias de Chips, Estadística Bursátil y Hardware IA",
    description:
      "6 noticias diarias para inversores de chips, laboratorio estadístico de 50 años en Wall Street y 1,000 guías especializadas.",
    images: [
      {
        url: OG_DEFAULT(),
        width: 1200,
        height: 675,
        alt: "RadarSemis.com — Diario de semiconductores y estadística de mercado",
      },
    ],
  },
};

const TICKER_TAPE_1 = [
  "NVDA · Aceleradores IA & CUDA",
  "TSM · Foundry 2nm GAAFET & CoWoS",
  "ASML · Monopolio Litografía EUV High-NA",
  "AVGO · ASICs Personalizados & Ethernet IA",
  "AMD · Chiplets Zen 5 & Instinct MI",
  "MU · Memoria HBM3E / HBM4 & NAND",
  "AMAT & LRCX · Equipos de Oblea WFE",
  "ARM · Arquitectura IP Eficiente",
];

const TICKER_TAPE_2 = [
  "PHLX Semiconductor Index (SOX)",
  "Estacionalidad Semanal Nasdaq 50 Años",
  "Comparativa Mensual Noviembre vs. Diciembre",
  "Semanas de Vencimiento OpEx & Triple Witching",
  "Rally de Santa Claus & Efecto Enero",
  "Ciclo Presidencial en Wall Street",
  "Setups Multi-Monitor & GPUs IA en Amazon",
];

const HOME_FAQS = [
  {
    q: "¿Cada cuánto se publican las noticias de empresas de semiconductores en RadarSemis.com?",
    a: "Nuestro sistema automatizado conectado a base de datos publica al menos 6 crónicas todos los días divididas en dos ediciones estratégicas para traders e inversores: 3 artículos temprano antes de la apertura de Wall Street y 3 artículos al cierre de la tarde.",
  },
  {
    q: "¿Cómo funciona el laboratorio estadístico semanal y mensual del Dow Jones, Nasdaq y SOX?",
    a: "Analizamos hasta cinco décadas de cierres históricos reales en Nasdaq Composite (IXIC), S&P 500 (SPX), Dow Jones (DJI) y el índice de semiconductores (SOX). Mostramos cuántas veces cada semana del mes o cada mes (por ejemplo, Noviembre frente a Diciembre) cerró en positivo o en negativo, junto con su retorno medio y eventos especiales como OpEx o el Rally de Santa Claus.",
  },
  {
    q: "¿Qué empresas y ETFs cubre la biblioteca de 1,000 artículos de RadarSemis?",
    a: "Cubrimos en profundidad toda la cadena de suministro sin solapamientos: diseñadores fabless (NVIDIA, AMD, Broadcom, Qualcomm, Marvell), fundiciones puras (TSMC, Intel Foundry, GlobalFoundries), equipos WFE y litografía (ASML, Applied Materials, Lam Research, KLA), memoria (Micron, SK Hynix, Samsung), software EDA/IP (Synopsys, Cadence, ARM) y ETFs sectoriales (SMH, SOXX, XSD y alternativas UCITS).",
  },
  {
    q: "¿Por qué incluyen guías de monitores, GPUs RTX, Mini PCs y libros en Amazon?",
    a: "Porque nuestros lectores son traders activos, analistas cuantitativos e ingenieros o entusiastas de IA que utilizan exactamente el silicio que cotiza en bolsa. Evaluamos con criterio técnico GPUs NVIDIA CUDA, procesadores AMD Ryzen, memorias DDR5/NVMe, monitores ultrawide de 49 pulgadas, respaldos UPS y bibliografía esencial en Amazon.com y Amazon.es.",
  },
  {
    q: "¿El contenido de RadarSemis.com constituye asesoramiento financiero?",
    a: "No. Toda la información periodística, fundamental y estadística publicada en RadarSemis.com tiene carácter estrictamente informativo, educativo y cuantitativo. Los patrones estacionales históricos reflejan frecuencias pasadas y nunca garantizan resultados futuros.",
  },
];

const SILO_ICONS: Record<string, string> = {
  chip: "🔬",
  scale: "⚖️",
  chart: "📈",
  wafer: "💿",
  compass: "🧭",
  calendar: "📅",
  gpu: "⚡",
  cpu: "🖥️",
  memory: "💾",
  monitor: "📊",
  lab: "🤖",
  book: "📚",
};

export default async function HomePage() {
  const [liveNews, weeklyReports, marketStats] = await Promise.all([
    getRecentSemiconductorNews(6),
    getWeeklyStatReports(1),
    getAllMarketStats(),
  ]);

  const cats = getCategories();
  const allArticles = getAllContent();
  const featuredArticles = allArticles.filter((a) => !a.isPillar).slice(0, 8);

  const heroImg =
    ambient("home-hero-semis", "") ||
    liveNews[0]?.featured_image ||
    "/icon.svg";

  const orbitItems: OrbitItem[] = [
    {
      k: "nvidia",
      name: "NVIDIA & GPUs IA",
      ticker: "NVDA",
      icon: "⚡",
      role: "Aceleración Paralela & Foso de Software CUDA",
      d: "Domina el entrenamiento y la inferencia de grandes modelos de lenguaje gracias a la combinación de arquitecturas Tensor Core, interconexión NVLink y más de 4 millones de desarrolladores en CUDA.",
      href: safeHref("/empresas-semiconductores/"),
    },
    {
      k: "tsmc",
      name: "TSMC Foundry",
      ticker: "TSM",
      icon: "💿",
      role: "Fundición Pura de 3nm/2nm & Empaquetado CoWoS",
      d: "Fabrica más del 90% de los procesadores lógicos más avanzados del planeta para NVIDIA, Apple, AMD, Broadcom y Qualcomm, siendo CoWoS el termómetro trimestral de oferta IA.",
      href: safeHref("/cadena-de-suministro-y-fabricacion/"),
    },
    {
      k: "asml",
      name: "ASML Litografía EUV",
      ticker: "ASML",
      icon: "🔦",
      role: "Monopolio Absoluto del Escáner Ultravioleta Extremo",
      d: "Único proveedor mundial de máquinas EUV y High-NA EUV capaces de imprimir geometrías sub-3nm con luz de 13.5 nanómetros; barrera tecnológica de décadas.",
      href: safeHref("/cadena-de-suministro-y-fabricacion/"),
    },
    {
      k: "broadcom",
      name: "Broadcom ASICs",
      ticker: "AVGO",
      icon: "🌐",
      role: "Silicio Personalizado (XPUs) & Switching Ethernet IA",
      d: "Socio clave de hiperescaladores en chips IA a medida (ASICs) y conmutadores Tomahawk/Jericho de baja latencia para interconectar decenas de miles de GPUs.",
      href: safeHref("/comparativas-acciones-chips/"),
    },
    {
      k: "amd",
      name: "AMD Chiplets",
      ticker: "AMD",
      icon: "🧩",
      role: "Arquitectura Modular Zen en CPUs EPYC & GPUs Instinct",
      d: "Revolucionó el rendimiento en servidores empresariales con diseños multi-chiplet sobre TSMC y compite en inferencia de centros de datos con su familia Instinct MI.",
      href: safeHref("/procesadores-cpus-y-mini-pcs/"),
    },
    {
      k: "micron",
      name: "Micron & HBM",
      ticker: "MU",
      icon: "🧠",
      role: "Memoria de Alto Ancho de Banda (HBM3E/HBM4) & DRAM",
      d: "Sin memoria HBM apilada verticalmente junto al procesador, las GPUs quedan hambrientas de datos. Los ciclos de precios DRAM y NAND multiplican el apalancamiento operativo.",
      href: safeHref("/memorias-hbm-ddr5-y-almacenamiento-nvme/"),
    },
    {
      k: "eda",
      name: "Synopsys, Cadence & ARM",
      ticker: "SNPS·ARM",
      icon: "📐",
      role: "Peaje de Software EDA & Licencias de Arquitectura",
      d: "Ingresos recurrentes de altísimo margen bruto ligados al presupuesto de I+D (no solo al volumen de obleas), esenciales para diseñar chips sin errores físicos.",
      href: safeHref("/analisis-fundamental-y-ciclos-chips/"),
    },
    {
      k: "wfe",
      name: "AMAT, Lam & KLA",
      ticker: "AMAT·KLAC",
      icon: "🔬",
      role: "Deposición Atómica, Grabado en Plasma y Metrología",
      d: "A medida que los transistores pasan a estructuras 3D GAAFET y backside power delivery, la intensidad de capital en maquinaria de deposición e inspección se dispara.",
      href: safeHref("/analisis-fundamental-y-ciclos-chips/"),
    },
  ];

  const counters: CounterMetric[] = [
    {
      v: 13.5,
      dec: 1,
      u: "nm",
      l: "Longitud de onda EUV",
      note: "Precisión óptica extrema en nodos sub-3nm",
      pct: 92,
    },
    {
      v: 300,
      dec: 0,
      u: "mm",
      l: "Oblea estándar líder",
      note: "Cientos de dies de alto valor por oblea",
      pct: 88,
    },
    {
      v: 50,
      dec: 0,
      u: "años",
      l: "Historial Nasdaq / SPX",
      note: "Base estadística real para estacionalidad",
      pct: 100,
    },
    {
      v: 6,
      dec: 0,
      u: "/ día",
      l: "Noticias publicadas",
      note: "3 crónicas de mañana + 3 crónicas de tarde",
      pct: 85,
    },
    {
      v: 12,
      dec: 0,
      u: "silos",
      l: "Arquitectura temática",
      note: "Bolsa, fabricación, trading y hardware IA",
      pct: 95,
    },
    {
      v: 1000,
      dec: 0,
      u: "guías",
      l: "Biblioteca evergreen",
      note: "0% canibalización de intención en Google",
      pct: 100,
    },
  ];

  const slides: CatalystSlide[] = [
    {
      img: ambient("home-euv-lithography", heroImg),
      tag: "Litografía",
      t: "Cuello de Botella High-NA EUV",
      d: "Cómo el cronograma de entregas de ASML anticipa el ciclo de CapEx de TSMC e Intel.",
      href: safeHref("/cadena-de-suministro-y-fabricacion/"),
      alt: "Sistema de litografía ultravioleta extrema en sala limpia",
    },
    {
      img: ambient("home-hbm-interposer", heroImg),
      tag: "Empaquetado",
      t: "Capacidad CoWoS y Memoria HBM",
      d: "Por qué el empaquetado 2.5D/3D define cuántas GPUs de IA pueden facturarse cada trimestre.",
      href: safeHref("/memorias-hbm-ddr5-y-almacenamiento-nvme/"),
      alt: "Oblea e interposer de memoria HBM de alta velocidad",
    },
    {
      img: ambient("home-quant-almanac", heroImg),
      tag: "Estacionalidad",
      t: "Diciembre, OpEx y Santa Rally",
      d: "Qué muestran cinco décadas de datos semanales en el Nasdaq y el índice SOX.",
      href: "/estadisticas-mercado/",
      alt: "Pantalla cuantitativa de probabilidades mensuales en bolsa",
    },
    {
      img: ambient("home-trading-desk", heroImg),
      tag: "Setup Trader",
      t: "Estaciones Ultrawide 49\" y 4K",
      d: "Ergonomía visual, paneles IPS sin quemado estático y respaldo UPS de onda pura.",
      href: safeHref("/monitores-y-setup-para-traders/"),
      alt: "Escritorio profesional de trading con monitor ultrawide de 49 pulgadas",
    },
    {
      img: ambient("home-ai-server-rack", heroImg),
      tag: "IA Local",
      t: "Workstations RTX CUDA en Casa",
      d: "Cuánta VRAM necesitas para inferencia de LLMs, cuantización y backtesting en Python.",
      href: safeHref("/tarjetas-graficas-ia-y-workstations/"),
      alt: "Estación de trabajo con GPU para inteligencia artificial",
    },
    {
      img: ambient("home-sec-filings", heroImg),
      tag: "Fundamental",
      t: "Días de Inventario (DOI) en 10-Q",
      d: "El indicador adelantado más fiable para detectar giros alcistas y techos cíclicos en chips.",
      href: safeHref("/analisis-fundamental-y-ciclos-chips/"),
      alt: "Análisis de estados financieros 10-K de empresas tecnológicas",
    },
  ];

  return (
    <>
      <ReadingProgress />
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              url: `${SITE_URL}/`,
              name: "RadarSemis.com — Noticias de Semiconductores, Estadística Bursátil y Hardware IA",
              inLanguage: "es",
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: HOME_FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />

      <main>
        {/* 1. HERO 3D TILT + PARTÍCULAS + BUSCADOR IA */}
        <Hero heroImg={heroImg} />

        {/* 2. DOBLE CINTA MARQUEE CONTRAPUESTA */}
        <section
          aria-label="Cinta sectorial de semiconductores y patrones bursátiles"
          className="border-y border-slate-200 bg-[#071527] py-4 text-white overflow-hidden space-y-2.5"
        >
          <div className="marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-track" aria-hidden={dup === 1}>
                {TICKER_TAPE_1.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold text-white/90 whitespace-nowrap"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div className="marquee reverse">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-track" aria-hidden={dup === 1}>
                {TICKER_TAPE_2.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300/90 whitespace-nowrap"
                  >
                    <span>◆</span>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* 3. DIARIO DE NOTICIAS EN VIVO (CRON MAÑANA + TARDE) */}
        <LiveNewsDesk news={liveNews} fallbackImg={heroImg} />

        {/* 4. LABORATORIO ESTADÍSTICO SEMANAL Y MENSUAL (DOW, NASDAQ, SPX, SOX) */}
        <MarketSeasonalityLab
          stats={marketStats}
          latestWeeklyReport={weeklyReports[0] || null}
        />

        {/* 5. BENTO GRID DE LOS 12 SILOS TEMÁTICOS */}
        <section className="py-20 bg-white">
          <div className="wrap">
            <div className="max-w-3xl">
              <span className="eyebrow">Arquitectura de 1,000 Artículos Especializados</span>
              <SplitHeading
                text="12 Ejes Temáticos"
                accent={{ text: "sin canibalización", className: "text-fxblue" }}
                className="section-title mt-2.5 text-fxink"
              />
              <p className="mt-3 text-[var(--muted)]">
                Desde el análisis fundamental de balances y estacionalidad cuantitativa
                hasta comparativas técnicas de hardware IA y setups de monitores en Amazon.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cats.map((c, idx) => (
                <Link
                  key={c.slug}
                  href={`/${c.slug}/`}
                  className="card spot group flex flex-col justify-between p-6"
                  data-reveal
                  data-reveal-delay={String(idx % 3)}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-fxsky text-2xl">
                        {SILO_ICONS[c.icon] || "🔬"}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-fxink">
                        {c.targetCount} análisis
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold text-fxink group-hover:text-fxblue transition">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
                      {c.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-fxblue">
                    <span>Explorar pilar</span>
                    <span className="transition group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. SCROLL STORY CON GSAP PINNED */}
        <ScrollStory />

        {/* 7. CICLO DEL SILICIO SVG + CONTADORES ANIMADOS */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#041122] via-[#071c34] to-[#042422] py-22 text-white">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[0.95fr_1.15fr]">
            <SiliconCycleSvg />
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                🔬 Física Industrial &amp; Escala Bursátil
              </span>
              <h2 className="section-title mt-3 text-white">
                Por qué el silicio mueve{" "}
                <span className="text-sky-300">todo el S&amp;P 500 y el Nasdaq</span>
              </h2>
              <p className="mt-3 text-white/75 leading-relaxed">
                Los semiconductores dejaron de ser un subsector auxiliar: hoy representan
                el motor directo del CapEx global en centros de datos, computación
                cuantitativa, electrificación automotriz y defensa.
              </p>
              <div className="mt-8">
                <IndustryCounters data={counters} />
              </div>
            </div>
          </div>
        </section>

        {/* 8. ÓRBITA INTERACTIVA DE 8 ESLABONES */}
        <section className="py-22 bg-gradient-to-b from-fxsky/60 via-white to-white">
          <div className="wrap">
            <SemisEcosystemOrbit items={orbitItems} />
          </div>
        </section>

        {/* 9. SLIDER INTERACTIVO MODO TRADER VS MODO INVERSOR */}
        <section className="py-20 bg-white">
          <div className="wrap">
            <div className="mb-8 max-w-3xl">
              <span className="eyebrow">Dos Estrategias · Una Misma Ventaja</span>
              <SplitHeading
                text="Adapta RadarSemis a tu"
                accent={{ text: "horizonte operativo", className: "text-fxblue" }}
                className="section-title mt-2.5 text-fxink"
              />
              <p className="mt-2 text-[var(--muted)]">
                Arrastra la escena para comparar qué métricas, noticias y equipamiento
                prioriza un operador de corto plazo frente a un inversor fundamental.
              </p>
            </div>
            <TraderInvestorSlider />
          </div>
        </section>

        {/* 10. CARRUSEL DE CATALIZADORES DE ALTO IMPACTO */}
        <section className="py-20 bg-fxsky/50">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow">Radares Temáticos</span>
              <h2 className="section-title mt-2 text-fxink">
                Catalizadores que definen{" "}
                <span className="text-fxblue">cada trimestre</span>
              </h2>
            </div>
            <CatalystsCarousel items={slides} />
          </div>
        </section>

        {/* 11. HUB DE HARDWARE IA, SETUPS DE TRADING Y LIBROS EN AMAZON */}
        <section id="hardware-amazon" className="py-22 bg-white">
          <div className="wrap">
            <div className="mb-10 max-w-3xl">
              <span className="eyebrow">
                Selección Técnica en Amazon.com y Amazon.es
              </span>
              <SplitHeading
                text="Equipa tu estación de"
                accent={{ text: "Trading, Quant e IA Local", className: "text-fxblue" }}
                className="section-title mt-2.5 text-fxink"
              />
              <p className="mt-3 text-[var(--muted)]">
                Del silicio que analizamos en bolsa directamente a tu escritorio:
                monitores ultrawide de 49&quot;, GPUs NVIDIA RTX CUDA, procesadores AMD
                Ryzen, unidades NVMe Micron/Samsung, UPS de onda pura y los mejores
                libros financieros.
              </p>
            </div>
            <AmazonHardwareHub />
          </div>
        </section>

        {/* 12. ANÁLISIS DESTACADOS DE LA BIBLIOTECA */}
        {featuredArticles.length > 0 && (
          <section className="py-20 bg-fxsky/65">
            <div className="wrap">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="eyebrow">Guías en Profundidad</span>
                  <h2 className="section-title mt-2 text-fxink">
                    Análisis fundamentales y{" "}
                    <span className="text-fxblue">comparativas clave</span>
                  </h2>
                </div>
                <OpenChatButton
                  label="Buscar en las 1,000 guías con IA"
                  className="btn btn-buy shine text-sm self-start sm:self-end"
                />
              </div>

              <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featuredArticles.map((a) => (
                  <ArticleCard key={a.path} a={a} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 13. PREGUNTAS FRECUENTES */}
        <section className="py-20 bg-white" aria-labelledby="home-faq">
          <div className="wrap max-w-4xl">
            <span className="eyebrow">Transparencia &amp; Metodología</span>
            <h2 id="home-faq" className="section-title mt-2 text-fxink">
              Preguntas frecuentes sobre RadarSemis.com
            </h2>
            <div className="mt-8 space-y-3.5">
              {HOME_FAQS.map((f) => (
                <details key={f.q} className="card group p-5 sm:p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-fxink">
                    <span>{f.q}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fxsky text-fxblue transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ClientEffects />
    </>
  );
}
