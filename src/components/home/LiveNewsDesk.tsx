import Image from "next/image";
import Link from "next/link";
import type { LiveNewsItem } from "@/lib/supabase";
import SplitHeading from "../SplitHeading";

function sentimentBadge(s: LiveNewsItem["sentiment"]) {
  if (s === "bullish") {
    return {
      label: "▲ Sesgo Alcista",
      cls: "bg-emerald-500/15 text-emerald-700 border-emerald-400/40",
    };
  }
  if (s === "bearish") {
    return {
      label: "▼ Alerta / Bajista",
      cls: "bg-rose-500/15 text-rose-700 border-rose-400/40",
    };
  }
  return {
    label: "◆ Lectura Neutral",
    cls: "bg-sky-500/15 text-sky-800 border-sky-400/40",
  };
}

function formatLimaDateTime(iso: string) {
  try {
    return new Date(iso).toLocaleString("es-PE", {
      timeZone: "America/Lima",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default function LiveNewsDesk({
  news,
  fallbackImg,
}: {
  news: LiveNewsItem[];
  fallbackImg: string;
}) {
  if (!news || news.length === 0) return null;

  const lead = news[0];
  const rest = news.slice(1, 6);
  const leadSent = sentimentBadge(lead.sentiment);

  return (
    <section
      id="noticias-en-vivo"
      className="py-20 bg-gradient-to-b from-white via-[#f4f9fd] to-white"
    >
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="eyebrow">
              Cobertura Diaria · Edición Mañana (07:00) y Tarde (16:30)
            </span>
            <SplitHeading
              text="Mesa de Noticias de"
              accent={{ text: "Semiconductores en Vivo", className: "text-fxblue" }}
              className="section-title mt-2.5 text-fxink"
            />
            <p className="mt-2 max-w-2xl text-[var(--muted)]">
              Al menos 6 crónicas diarias enfocadas en lo que mueve cotizaciones,
              márgenes brutos, CapEx de fundiciones y cuellos de botella de IA para
              traders e inversores bursátiles.
            </p>
          </div>
          <Link
            href="/noticias/"
            className="btn btn-ghost shrink-0 self-start md:self-end text-sm"
          >
            Ver hemeroteca completa →
          </Link>
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-[1.2fr_1fr]">
          {/* Noticia Principal (Portada Diario) */}
          <article
            className="card spot group flex flex-col justify-between overflow-hidden"
            data-reveal
          >
            <div>
              <Link
                href={`/noticias/${lead.slug}/`}
                className="relative block aspect-[16/9] overflow-hidden bg-[#071526]"
              >
                <Image
                  src={lead.featured_image || fallbackImg}
                  alt={lead.image_alt || lead.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
                    ● Última Hora
                  </span>
                  {lead.ticker && (
                    <span className="rounded-full bg-[#061325]/90 px-3 py-1 font-display text-xs font-extrabold text-amber-300 border border-white/15">
                      ${lead.ticker}
                    </span>
                  )}
                </div>
              </Link>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-bold ${leadSent.cls}`}
                  >
                    {leadSent.label}
                  </span>
                  {lead.subsector && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700">
                      {lead.subsector}
                    </span>
                  )}
                  <span className="text-[var(--muted)]">
                    · {formatLimaDateTime(lead.published_at)} (Lima)
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold leading-tight text-fxink group-hover:text-fxblue transition">
                  <Link href={`/noticias/${lead.slug}/`}>{lead.title}</Link>
                </h3>

                {lead.excerpt && (
                  <p className="mt-3 text-base text-[var(--muted)] leading-relaxed">
                    {lead.excerpt}
                  </p>
                )}

                {Array.isArray(lead.quick_takeaways) &&
                  lead.quick_takeaways.length > 0 && (
                    <ul className="mt-4 space-y-1.5 rounded-2xl bg-fxsky/80 p-4 text-xs sm:text-sm text-fxink border border-fxblue/15">
                      {lead.quick_takeaways.slice(0, 3).map((t, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-extrabold text-fxblue">▸</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  )}
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-7 flex items-center justify-between border-t border-[var(--line)] pt-4 text-sm">
              <span className="text-xs text-[var(--muted)]">
                {lead.read_time || "4 min lectura"}
              </span>
              <Link
                href={`/noticias/${lead.slug}/`}
                className="font-display font-extrabold text-fxblue hover:underline"
              >
                Leer crónica completa →
              </Link>
            </div>
          </article>

          {/* Columna Derecha: 5 Noticias Recientes del Día */}
          <div className="flex flex-col gap-4">
            {rest.map((item, idx) => {
              const sb = sentimentBadge(item.sentiment);
              return (
                <article
                  key={item.id}
                  className="card spot group grid grid-cols-[112px_1fr] sm:grid-cols-[140px_1fr] gap-4 overflow-hidden p-3"
                  data-reveal
                  data-reveal-delay={String(Math.min(idx + 1, 3))}
                >
                  <Link
                    href={`/noticias/${item.slug}/`}
                    className="relative aspect-[4/3] sm:aspect-[16/10] h-full w-full overflow-hidden rounded-xl bg-[#071526]"
                  >
                    <Image
                      src={item.featured_image || fallbackImg}
                      alt={item.image_alt || item.title}
                      fill
                      sizes="160px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    {item.ticker && (
                      <span className="absolute bottom-1.5 left-1.5 rounded-md bg-[#061325]/90 px-1.5 py-0.5 font-display text-[10px] font-extrabold text-amber-300">
                        ${item.ticker}
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-col justify-between py-0.5 pr-1 min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span
                          className={`rounded-full border px-2 py-0.2 font-bold ${sb.cls}`}
                        >
                          {sb.label}
                        </span>
                        <span className="text-[var(--muted)] truncate">
                          {formatLimaDateTime(item.published_at)}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-sm sm:text-base font-extrabold leading-snug text-fxink group-hover:text-fxblue transition line-clamp-2">
                        <Link href={`/noticias/${item.slug}/`}>{item.title}</Link>
                      </h3>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--muted)]">
                      <span>{item.subsector || "Semiconductores"}</span>
                      <Link
                        href={`/noticias/${item.slug}/`}
                        className="font-bold text-fxblue hover:underline"
                      >
                        Leer →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
