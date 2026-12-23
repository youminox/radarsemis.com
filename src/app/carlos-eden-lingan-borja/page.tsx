import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import { SITE_NAME, SITE_URL } from "@/lib/content";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) · Titular y Fundador de RadarSemis.com",
  description:
    "Perfil oficial de titularidad, dirección editorial y trayectoria empresarial de Carlos Eden Lingan Borja (Charlie Lingan), fundador y propietario legal de RadarSemis.com.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    siteName: SITE_NAME,
    url: PAGE_URL,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) · Propietario de RadarSemis.com",
    description:
      "Información oficial sobre la titularidad legal, transparencia editorial y trayectoria empresarial detrás de RadarSemis.com.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${PAGE_URL}#profilepage`,
  url: PAGE_URL,
  name: "Carlos Eden Lingan Borja · Titular Oficial de RadarSemis.com",
  description:
    "Página oficial de titularidad y responsabilidad editorial de Carlos Eden Lingan Borja (Charlie Lingan) en RadarSemis.com.",
  inLanguage: "es",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${PAGE_URL}#person`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    jobTitle: "Fundador, Titular Legal y Director Editorial",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    worksFor: {
      "@type": "NewsMediaOrganization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    knowsAbout: [
      "Industria de Semiconductores",
      "Estadística Histórica Bursátil",
      "Hardware para Inteligencia Artificial",
      "Emprendimiento Digital y Desarrollo de Marcas",
    ],
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <Header />
      <main className="pt-[68px] bg-white">
        {/* Layout Variant 1: Hero Semiconductores + Flujo Editorial Vertical Estructurado */}
        <section className="hero border-b border-white/10 py-14 sm:py-20">
          <div className="hero-grid" aria-hidden="true" />
          <div className="wrap max-w-4xl relative z-10">
            <div className="[&_nav]:text-white/60 [&_a:hover]:text-sky-300 [&_span]:text-emerald-300">
              <Breadcrumbs
                items={[
                  {
                    name: "Carlos Eden Lingan Borja",
                    href: "/carlos-eden-lingan-borja/",
                  },
                ]}
              />
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-200">
              Titularidad Verificada · RadarSemis.com
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              CARLOS EDEN LINGAN BORJA
            </h1>

            <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-white/80">
              <strong className="text-white">RadarSemis.com</strong> es propiedad
              de{" "}
              <strong className="text-emerald-300">
                CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
              </strong>
              , fundador, titular legal y director editorial responsable del
              proyecto.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="chip text-white/90">
                Fundador &amp; Director Editorial
              </span>
              <span className="chip text-emerald-200">
                Semiconductores · SOX · Nasdaq · Dow Jones
              </span>
              <a
                href="mailto:info@charlielingan.com"
                className="chip text-sky-200 hover:bg-white/15 transition"
              >
                info@charlielingan.com
              </a>
            </div>
          </div>
        </section>

        {/* Bloque 1: Identidad del Titular y Estándares de Transparencia */}
        <section className="py-12 sm:py-16">
          <div className="wrap max-w-4xl space-y-10">
            <article className="card card-static p-6 sm:p-9">
              <p className="eyebrow">Identidad Legal y Responsabilidad</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-fxink">
                Quién dirige y respalda legalmente a RadarSemis.com
              </h2>
              <div className="xrule mt-4" />
              <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#1c2f3e]">
                <p>
                  La propiedad jurídica, la línea informativa y la supervisión de
                  contenidos de <strong>RadarSemis.com</strong> recaen
                  íntegramente en{" "}
                  <strong>
                    CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
                  </strong>
                  . Al publicar de manera abierta quién encabeza el diario y cómo
                  contactarlo, garantizamos trazabilidad editorial ante cada
                  lector que consulta nuestras crónicas de chips, tablas
                  estacionales o comparativas de equipos de cómputo.
                </p>
                <p>
                  Esta política de transparencia responde al estándar de calidad
                  exigido por <strong>Google AdSense</strong>, al cumplimiento
                  estricto del{" "}
                  <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon
                  Associates Operating Agreement) y a las directrices{" "}
                  <strong>E-E-A-T</strong> de Google (Experiencia, Conocimiento,
                  Autoridad y Confianza). Toda recomendación de hardware para
                  inteligencia artificial o escritorios de trading mantiene
                  criterio técnico independiente y divulgación visible de
                  afiliación.
                </p>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3 text-xs">
                <div className="rounded-2xl border border-[#d6e4f0] bg-[#eef6fc] p-4">
                  <p className="font-display font-extrabold uppercase tracking-wider text-fxbluedeep">
                    Google E-E-A-T
                  </p>
                  <p className="mt-1 text-[#526577]">
                    Responsable editorial identificado con metodología abierta en
                    cada análisis sectorial.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#d6e4f0] bg-[#ecfdf5] p-4">
                  <p className="font-display font-extrabold uppercase tracking-wider text-[#047857]">
                    Amazon Afiliados
                  </p>
                  <p className="mt-1 text-[#526577]">
                    Alineación con el Acuerdo Operativo de Amazon Afiliados en
                    Amazon.com y Amazon.es.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#d6e4f0] bg-amber-50/70 p-4">
                  <p className="font-display font-extrabold uppercase tracking-wider text-[#b45309]">
                    Google AdSense
                  </p>
                  <p className="mt-1 text-[#526577]">
                    Publicación independiente con identificación clara del editor
                    y políticas legales accesibles.
                  </p>
                </div>
              </div>
            </article>

            {/* Bloque 2: Propósito Real Adaptado al Nicho de RadarSemis.com */}
            <article className="card card-static p-6 sm:p-9 bg-gradient-to-br from-white via-white to-[#eef6fc]/70">
              <p className="eyebrow">Propósito Editorial del Diario</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-fxink">
                Por qué existe RadarSemis.com para seguir semiconductores,
                estadística bursátil y hardware IA
              </h2>
              <div className="xrule mt-4" />
              <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#1c2f3e]">
                <p>
                  Seguir la cadena de valor de empresas como{" "}
                  <strong>
                    NVIDIA, TSMC, ASML, AMD, Broadcom y Micron
                  </strong>{" "}
                  exige cruzar noticias corporativas, resultados trimestrales,
                  cuellos de botella de litografía EUV o memoria HBM y el
                  comportamiento real de los grandes índices estadounidenses. Sin
                  embargo, el lector hispanohablante suele encontrar titulares
                  superficiales desconectados de los datos históricos.
                </p>
                <p>
                  <strong>RadarSemis.com</strong> nació para reunir en un solo
                  espacio en español cobertura diaria del ecosistema de chips,
                  estadística histórica semanal y mensual de{" "}
                  <strong>Dow Jones, Nasdaq y el índice SOX</strong>, junto con
                  guías prácticas de hardware IA y setups de trading en Amazon.
                  Nuestro objetivo es ayudar a traders, inversores autodidactas e
                  ingenieros a tomar decisiones mejor informadas con cifras
                  verificables, análisis honesto y comparativas de equipamiento
                  que ahorran tiempo de investigación y evitan compras
                  equivocadas, recordando siempre que el contenido es puramente
                  informativo y no constituye asesoramiento financiero.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/noticias/" className="btn btn-buy text-sm">
                  Leer Noticias de Semiconductores
                </Link>
                <Link
                  href="/estadisticas-mercado/"
                  className="btn btn-ghost text-sm"
                >
                  Explorar Estadística Dow, Nasdaq y SOX
                </Link>
              </div>
            </article>

            {/* Bloque 3: Trayectoria Empresarial (Credenciales Visuales SIN Enlaces Externos) */}
            <article className="rounded-3xl border border-white/10 bg-[#050d1a] p-6 sm:p-9 text-white shadow-xl">
              <p className="inline-flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-widest text-emerald-300">
                Trayectoria y Credenciales
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
                Experiencia empresarial que sustenta la operación de
                RadarSemis.com
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/75">
                Además de dirigir publicaciones especializadas en mercados y
                tecnología, Carlos Eden Lingan Borja cuenta con recorrido como
                emprendedor digital y constructor de marcas consolidadas,
                aplicando criterios de rigor comercial, disciplina operativa y
                enfoque en resultados medibles en cada iniciativa que impulsa.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 font-display text-xs font-extrabold text-sky-300">
                    YM
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    You Minox
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    Referencia de marca digital orientada a la construcción de
                    audiencias, curación de catálogo y posicionamiento comercial
                    sostenido.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 font-display text-xs font-extrabold text-emerald-300">
                    VZ
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    Venzzio
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    Proyecto empresarial de marca enfocado en propuesta de valor
                    diferenciada, coherencia visual y relación de largo plazo con
                    el cliente.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 font-display text-xs font-extrabold text-amber-300">
                    PF
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    Proflimsa
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    Referente de trayectoria en gestión empresarial real,
                    cumplimiento operativo y estándares profesionales en el
                    entorno corporativo.
                  </p>
                </div>
              </div>
            </article>

            {/* Bloque 4: Referencia a la Web Personal del Fundador (ÚNICO enlace externo dofollow) */}
            <article className="card card-static p-6 sm:p-9 border-sky-200 bg-[#eef6fc]/60">
              <p className="eyebrow">Portal Central del Fundador</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-fxink">
                Dónde consultar la red de proyectos vinculada a RadarSemis.com
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#1c2f3e]">
                Los inversores, lectores técnicos, fabricantes de hardware y
                medios que deseen conocer el perfil biográfico completo, otras
                publicaciones digitales y el ecosistema de marcas impulsadas por
                el fundador de este diario pueden consultar directamente la{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-fxbluedeep underline decoration-[#0093dd]/60 underline-offset-4 hover:text-fxink transition"
                >
                  web oficial de Charlie Lingan
                </a>
                , espacio matriz que centraliza su trayectoria y proyectos
                activos fuera del seguimiento diario de semiconductores.
              </p>
            </article>

            {/* Bloque 5: Contacto Oficial Directo */}
            <article className="card card-static p-6 sm:p-9">
              <p className="eyebrow">Canal Directo con el Editor</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-fxink">
                Contacto con RadarSemis.com para correcciones, prensa o
                propuestas comerciales
              </h2>
              <div className="xrule mt-4" />
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#1c2f3e]">
                Si deseas plantear una duda sobre nuestras series históricas de
                Dow Jones, Nasdaq o SOX, sugerir una actualización en una guía de
                GPUs o monitores de trading, señalar una corrección editorial o
                proponer una colaboración comercial para RadarSemis.com, escribe
                directamente al correo oficial del titular:
              </p>
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-[#d6e4f0] bg-[#eef6fc] p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#526577]">
                    Correo oficial de Carlos Eden Lingan Borja
                  </p>
                  <a
                    href="mailto:info@charlielingan.com"
                    className="mt-1 inline-block font-display text-lg sm:text-xl font-extrabold text-fxbluedeep underline underline-offset-4 hover:text-fxink transition"
                  >
                    info@charlielingan.com
                  </a>
                </div>
                <a
                  href="mailto:info@charlielingan.com"
                  className="btn btn-lime text-sm"
                >
                  Enviar correo directo
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-[#d6e4f0] flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[#526577]">
                <Link href="/aviso-legal/" className="hover:text-fxbluedeep underline">
                  Aviso Legal
                </Link>
                <Link
                  href="/divulgacion-de-afiliados/"
                  className="hover:text-fxbluedeep underline"
                >
                  Divulgación de Afiliados
                </Link>
                <Link
                  href="/politica-editorial/"
                  className="hover:text-fxbluedeep underline"
                >
                  Política Editorial
                </Link>
                <Link
                  href="/politica-de-privacidad/"
                  className="hover:text-fxbluedeep underline"
                >
                  Política de Privacidad
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickyBar={false} />
    </>
  );
}
