"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { LiveNewsItem, MarketStatRow } from "@/lib/supabase";
import SplitHeading from "../SplitHeading";

const MONTH_NAMES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const INDEX_META: Record<
  MarketStatRow["index_code"],
  { short: string; badge: string }
> = {
  IXIC: { short: "Nasdaq Composite", badge: "Tech & IA" },
  DJI: { short: "Dow Jones Industrial", badge: "Blue Chips" },
  SPX: { short: "S&P 500", badge: "Wall Street" },
  SOX: { short: "PHLX Semiconductor", badge: "Índice Chips" },
};

export default function MarketSeasonalityLab({
  stats,
  latestWeeklyReport,
}: {
  stats: MarketStatRow[];
  latestWeeklyReport: LiveNewsItem | null;
}) {
  const now = new Date();
  const defaultMonth = now.getUTCMonth() + 1; // 1..12
  const defaultWeekOfMonth = Math.min(4, Math.floor((now.getUTCDate() - 1) / 7) + 1);

  const [tab, setTab] = useState<"week" | "months" | "events">("week");
  const [selectedMonth, setSelectedMonth] = useState<number>(defaultMonth);
  const [selectedWeek, setSelectedWeek] = useState<number>(defaultWeekOfMonth);
  const [selectedIndex, setSelectedIndex] =
    useState<MarketStatRow["index_code"]>("IXIC");

  const weekKey = `M${String(selectedMonth).padStart(2, "0")}_W${selectedWeek}`;

  const weekRows = useMemo(() => {
    const order: MarketStatRow["index_code"][] = ["IXIC", "DJI", "SOX", "SPX"];
    return order
      .map((code) =>
        stats.find(
          (r) =>
            r.period_type === "month_week" &&
            r.period_key === weekKey &&
            r.index_code === code
        )
      )
      .filter(Boolean) as MarketStatRow[];
  }, [stats, weekKey]);

  // Noviembre, Diciembre y Enero para comparativa destacada
  const triptychMonths = useMemo(() => {
    const prevM = selectedMonth === 1 ? 12 : selectedMonth - 1;
    const nextM = selectedMonth === 12 ? 1 : selectedMonth + 1;
    return [prevM, selectedMonth, nextM].map((m) => {
      const key = String(m).padStart(2, "0");
      return {
        monthNum: m,
        name: MONTH_NAMES[m - 1],
        row: stats.find(
          (r) =>
            r.period_type === "month" &&
            (r.period_key === key || r.period_key === `M${key}`) &&
            r.index_code === selectedIndex
        ),
      };
    });
  }, [stats, selectedMonth, selectedIndex]);

  const allTwelveMonths = useMemo(() => {
    return Array.from({ length: 12 }, (_, idx) => {
      const m = idx + 1;
      const key = String(m).padStart(2, "0");
      return stats.find(
        (r) =>
          r.period_type === "month" &&
          (r.period_key === key || r.period_key === `M${key}`) &&
          r.index_code === selectedIndex
      );
    }).filter(Boolean) as MarketStatRow[];
  }, [stats, selectedIndex]);

  const specialAndConditional = useMemo(() => {
    return stats.filter(
      (r) =>
        r.index_code === selectedIndex &&
        (r.period_type === "conditional" ||
          r.period_type === "special_event" ||
          r.period_type === "presidential_cycle")
    );
  }, [stats, selectedIndex]);

  return (
    <section
      id="laboratorio-estadistico"
      className="relative overflow-hidden bg-[#051020] py-22 text-white"
    >
      <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />

      <div className="wrap relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              📊 Radar Semanal Cuantitativo · Hasta 50 Años de Historia Real
            </span>
            <SplitHeading
              text="¿Cuántas veces cerró en positivo o en negativo"
              accent={{
                text: "en las últimas décadas?",
                className: "text-emerald-300",
              }}
              className="section-title mt-3 text-white"
            />
            <p className="mt-3 max-w-3xl text-white/75 leading-relaxed">
              Los traders institucionales no adivinan: miden frecuencias históricas.
              Explora cuántas veces el{" "}
              <strong className="text-white">
                Nasdaq, Dow Jones, S&amp;P 500 y el índice de Semiconductores (SOX)
              </strong>{" "}
              cerraron al alza vs. a la baja en cada semana del mes, mes del año
              (como Noviembre vs. Diciembre), vencimientos OpEx y Rally de Santa Claus.
            </p>
          </div>

          {latestWeeklyReport && (
            <Link
              href={`/estadisticas-mercado/${latestWeeklyReport.slug}/`}
              className="btn btn-amber shine shrink-0 self-start lg:self-end text-xs sm:text-sm"
            >
              <span>📑 Leer Informe Semanal Activo</span>
              <span aria-hidden>→</span>
            </Link>
          )}
        </div>

        {/* Pestañas del Laboratorio */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex flex-wrap gap-2" role="tablist">
            {[
              {
                id: "week" as const,
                label: `📅 Semana Actual (${selectedWeek}.ª Sem. de ${MONTH_NAMES[selectedMonth - 1]})`,
              },
              {
                id: "months" as const,
                label: "📆 Noviembre vs. Diciembre & Mapa 12 Meses",
              },
              {
                id: "events" as const,
                label: "⚡ Condicionales, OpEx, Santa Rally & Ciclo Presidencial",
              },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  tab === t.id
                    ? "bg-sky-500 text-slate-950 shadow-lg"
                    : "bg-white/8 text-white/75 hover:bg-white/15 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab !== "week" && (
            <div className="flex items-center gap-1.5 rounded-full bg-white/8 p-1 border border-white/15">
              {(["IXIC", "DJI", "SOX", "SPX"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setSelectedIndex(code)}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold transition cursor-pointer ${
                    selectedIndex === code
                      ? "bg-emerald-400 text-slate-950"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* TAB 1: SEMANA DEL MES EN LOS 4 ÍNDICES */}
        {tab === "week" && (
          <div className="mt-7">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.05] p-4">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Explorar otra ventana semanal:
                </label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  aria-label="Seleccionar mes"
                  className="rounded-xl border border-white/20 bg-[#081a30] px-3 py-2 text-sm font-bold text-white outline-none focus:border-sky-400"
                >
                  {MONTH_NAMES.map((m, i) => (
                    <option key={m} value={i + 1}>
                      {m}
                    </option>
                  ))}
                </select>
                <div className="inline-flex rounded-xl bg-[#081a30] p-1 border border-white/15">
                  {[1, 2, 3, 4].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setSelectedWeek(w)}
                      className={`rounded-lg px-3 py-1 text-xs font-extrabold cursor-pointer transition ${
                        selectedWeek === w
                          ? "bg-sky-400 text-slate-950"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      {w}.ª Semana
                    </button>
                  ))}
                </div>
              </div>
              <Link
                href="/estadisticas-mercado/"
                className="text-xs font-bold text-emerald-300 hover:underline"
              >
                Abrir explorador completo de 52 semanas →
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {weekRows.map((row) => {
                const meta = INDEX_META[row.index_code];
                const isBull = row.win_rate_pct >= 53;
                const isBear = row.win_rate_pct < 48;
                return (
                  <div
                    key={row.id}
                    className="glass spot spot-dark p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                            {meta.badge} · {row.years_analyzed} Años Analizados
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                            {meta.short} ({row.index_code})
                          </h3>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 font-display text-sm font-extrabold ${
                            isBull
                              ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/40"
                              : isBear
                              ? "bg-rose-500/20 text-rose-300 border border-rose-400/40"
                              : "bg-amber-400/20 text-amber-300 border border-amber-400/40"
                          }`}
                        >
                          {row.win_rate_pct.toFixed(1)}% Positivo
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3 text-center">
                        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3.5">
                          <p className="font-display text-3xl font-extrabold text-emerald-300">
                            {row.positive_count}
                          </p>
                          <p className="text-xs font-semibold text-emerald-100/80">
                            Veces Positivo (Alza)
                          </p>
                        </div>
                        <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-3.5">
                          <p className="font-display text-3xl font-extrabold text-rose-300">
                            {row.negative_count}
                          </p>
                          <p className="text-xs font-semibold text-rose-100/80">
                            Veces Negativo (Baja)
                          </p>
                        </div>
                      </div>

                      {/* Barra visual verde vs roja */}
                      <div className="mt-4">
                        <div className="flex h-3 overflow-hidden rounded-full bg-rose-500/50">
                          <div
                            className="bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-500"
                            style={{ width: `${row.win_rate_pct}%` }}
                          />
                        </div>
                        <div className="mt-1.5 flex justify-between text-[11px] text-white/65">
                          <span>
                            Retorno medio:{" "}
                            <strong
                              className={
                                row.avg_return_pct >= 0
                                  ? "text-emerald-300"
                                  : "text-rose-300"
                              }
                            >
                              {row.avg_return_pct >= 0 ? "+" : ""}
                              {row.avg_return_pct.toFixed(2)}%
                            </strong>
                          </span>
                          <span>
                            Mejor: +{row.best_return_pct.toFixed(1)}% ({row.best_year}) ·
                            Peor: {row.worst_return_pct.toFixed(1)}% ({row.worst_year})
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-xs sm:text-sm text-white/80 leading-relaxed">
                        {row.trader_note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: COMPARATIVA MENSUAL (EJ. NOVIEMBRE VS DICIEMBRE VS ENERO) + 12 MESES */}
        {tab === "months" && (
          <div className="mt-7 space-y-8">
            <div className="grid gap-5 md:grid-cols-3">
              {triptychMonths.map(({ monthNum, name, row }) => {
                if (!row) return null;
                const isCurrent = monthNum === selectedMonth;
                return (
                  <div
                    key={monthNum}
                    className={`rounded-3xl p-6 border ${
                      isCurrent
                        ? "border-2 border-emerald-400 bg-emerald-500/10 shadow-xl"
                        : "border-white/15 bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                        {isCurrent ? "● Mes Seleccionado" : "Comparativa"}
                      </span>
                      <span className="text-xs text-white/65">
                        {row.years_analyzed} años ({row.index_code})
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                      {name}
                    </h3>
                    <p className="mt-3 text-sm text-white/85">
                      En las últimas{" "}
                      <strong>{row.years_analyzed} décadas/años</strong>, {name}{" "}
                      fue{" "}
                      <strong className="text-emerald-300">
                        {row.positive_count} veces positivo
                      </strong>{" "}
                      y{" "}
                      <strong className="text-rose-300">
                        {row.negative_count} veces negativo
                      </strong>{" "}
                      ({row.win_rate_pct.toFixed(1)}% de cierres alcistas).
                    </p>
                    <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-rose-500/45">
                      <div
                        className="bg-emerald-400"
                        style={{ width: `${row.win_rate_pct}%` }}
                      />
                    </div>
                    <p className="mt-3 text-xs text-white/65">
                      Rendimiento promedio mensual:{" "}
                      <strong
                        className={
                          row.avg_return_pct >= 0
                            ? "text-emerald-300"
                            : "text-rose-300"
                        }
                      >
                        {row.avg_return_pct >= 0 ? "+" : ""}
                        {row.avg_return_pct.toFixed(2)}%
                      </strong>{" "}
                      · Mediana: {row.median_return_pct >= 0 ? "+" : ""}
                      {row.median_return_pct.toFixed(2)}%
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {allTwelveMonths.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMonth(idx + 1)}
                  className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                    selectedMonth === idx + 1
                      ? "border-sky-400 bg-sky-500/20"
                      : "border-white/10 bg-white/[0.04] hover:border-white/30"
                  }`}
                >
                  <p className="font-display text-sm font-extrabold text-white">
                    {MONTH_NAMES[idx]}
                  </p>
                  <p className="mt-1 font-display text-xl font-extrabold text-emerald-300">
                    {m.win_rate_pct.toFixed(0)}%
                  </p>
                  <p className="text-[11px] text-white/70">
                    +{m.positive_count} / -{m.negative_count}
                  </p>
                  <p
                    className={`mt-1 text-[11px] font-bold ${
                      m.avg_return_pct >= 0 ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    Media: {m.avg_return_pct >= 0 ? "+" : ""}
                    {m.avg_return_pct.toFixed(2)}%
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: EVENTOS ESPECIALES, CONDICIONALES Y CICLO PRESIDENCIAL */}
        {tab === "events" && (
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {specialAndConditional.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-white/15 bg-white/[0.05] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-sky-400/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
                    {ev.period_type === "conditional"
                      ? "Probabilidad Condicional"
                      : ev.period_type === "presidential_cycle"
                      ? "Ciclo Presidencial EE. UU."
                      : "Evento Estacional Clave"}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-white leading-snug">
                    {ev.period_label}
                  </h3>
                  <p className="mt-2 text-xs text-white/75 leading-relaxed">
                    {ev.trader_note}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span>
                    <strong className="text-emerald-300">
                      +{ev.positive_count}
                    </strong>{" "}
                    vs{" "}
                    <strong className="text-rose-300">
                      -{ev.negative_count}
                    </strong>{" "}
                    ({ev.win_rate_pct.toFixed(1)}%)
                  </span>
                  <span
                    className={`font-display font-extrabold ${
                      ev.avg_return_pct >= 0
                        ? "text-emerald-300"
                        : "text-rose-300"
                    }`}
                  >
                    Media {ev.avg_return_pct >= 0 ? "+" : ""}
                    {ev.avg_return_pct.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-7 text-center text-xs text-white/50">
          Nota metodológica: frecuencias calculadas sobre cierres históricos reales de{" "}
          <code>IXIC</code>, <code>SPX</code>, <code>DJI</code> y <code>SOX</code>. Los
          rendimientos pasados y patrones estacionales describen probabilidades
          históricas, nunca certezas futuras ni recomendaciones de inversión.
        </p>
      </div>
    </section>
  );
}
