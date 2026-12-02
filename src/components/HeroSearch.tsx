"use client";

import { useState, type FormEvent } from "react";
import { OPEN_CHAT_EVENT } from "@/lib/client-constants";

const QUICK_CHIPS = [
  "NVDA vs AVGO márgenes IA",
  "Estadística Nasdaq 1.ª semana Dic",
  "Mejor monitor 49\" trading Amazon",
  "ETF SMH vs SOXX diferencias",
];

export default function HeroSearch() {
  const [q, setQ] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = q.trim();
    if (!text) return;
    window.dispatchEvent(
      new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt: text } })
    );
    setQ("");
  };

  return (
    <div className="mt-7 max-w-xl">
      <form
        onSubmit={submit}
        className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 p-1.5 pl-4 backdrop-blur-md transition focus-within:border-sky-400/70 focus-within:bg-white/15"
      >
        <span className="text-sky-300" aria-hidden>
          🔎
        </span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busca un ticker (NVDA, TSM, ASML), estadística del Nasdaq o hardware en Amazon…"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white placeholder:text-white/55 outline-none"
          aria-label="Buscar en RadarSemis o consultar al Analista IA"
        />
        <button
          type="submit"
          className="btn btn-lime shine !px-4 !py-2.5 text-xs sm:text-sm cursor-pointer"
        >
          Preguntar IA
        </button>
      </form>
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-semibold text-white/55">Tendencias:</span>
        {QUICK_CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt: c } })
              )
            }
            className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-white/80 transition hover:border-sky-400/50 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
