"use client";

import Link from "next/link";
import { useState } from "react";

export type OrbitItem = {
  k: string;
  name: string;
  ticker: string;
  icon: string;
  role: string;
  d: string;
  href: string;
};

export default function SemisEcosystemOrbit({ items }: { items: OrbitItem[] }) {
  const [active, setActive] = useState(0);
  const a = items[active];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr]">
      <div className="orbit mx-auto w-full max-w-[520px]">
        <div className="orbit-ring" />
        <div className="orbit-ring r2" />
        <div className="absolute inset-[24%] grid place-items-center rounded-full bg-gradient-to-br from-[#061529] via-[#0b2342] to-[#052e2b] shadow-[0_24px_50px_-15px_rgba(0,90,150,0.45)] border-2 border-sky-400/40 p-4 text-center text-white">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-sky-300">
              Oblea 300 mm
            </p>
            <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold leading-tight">
              Ecosistema Global
            </p>
            <p className="mt-1 text-xs text-emerald-300 font-bold">
              8 Fosos Defensivos
            </p>
          </div>
        </div>

        <div className="orbit-spin">
          {items.map((it, i) => {
            const ang = (i / items.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(ang) * 44;
            const y = 50 + Math.sin(ang) * 44;
            const on = i === active;
            return (
              <div
                key={it.k}
                className="orbit-item absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    aria-pressed={on}
                    aria-label={`Ver ${it.name}`}
                    className={`group grid h-14 w-14 place-items-center overflow-hidden rounded-full border-[3px] bg-white shadow-lg transition-all duration-300 sm:h-[74px] sm:w-[74px] cursor-pointer ${
                      on
                        ? "scale-110 border-fxblue shadow-[0_12px_30px_-10px_rgba(0,147,221,0.85)]"
                        : "border-white hover:border-fxblue/60"
                    }`}
                  >
                    <div className="text-center leading-none">
                      <span className="block text-xl sm:text-2xl" aria-hidden>
                        {it.icon}
                      </span>
                      <span className="mt-0.5 block font-display text-[9px] sm:text-[10px] font-extrabold text-fxink">
                        {it.ticker}
                      </span>
                    </div>
                  </button>
                  <span
                    className={`pointer-events-none absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold sm:block ${
                      on ? "bg-fxblue text-white" : "bg-white/95 text-fxink shadow"
                    }`}
                  >
                    {it.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <span className="eyebrow">Mapa de Poder del Sector</span>
        <h2 className="section-title mt-3 text-fxink">
          8 Eslabones que dominan{" "}
          <span className="text-fxblue">la industria del chip</span>
        </h2>
        <p className="mt-3 text-[var(--muted)]">
          Pasa el cursor o pulsa cualquier nodo de la órbita: ningún fabricante puede
          producir un acelerador de IA en solitario sin estos ocho monopolios y
          oligopolios tecnológicos.
        </p>

        <div
          key={active}
          className="card card-static spot mt-7 p-6 sm:p-7"
          style={{ animation: "wordup .45s ease both" }}
        >
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-fxsky text-3xl">
              {a.icon}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-2xl font-extrabold leading-tight text-fxink">
                  {a.name}
                </p>
                <span className="rounded-full bg-[#061529] px-2.5 py-0.5 font-display text-xs font-extrabold text-amber-300">
                  {a.ticker}
                </span>
              </div>
              <p className="text-sm font-semibold text-fxbluedeep mt-0.5">
                {a.role}
              </p>
            </div>
          </div>
          <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
            {a.d}
          </p>
          <Link
            href={a.href}
            className="mt-5 inline-flex items-center gap-2 font-display font-bold text-fxblue hover:underline"
          >
            Explorar análisis del eslabón: {a.name} →
          </Link>
        </div>

        <div
          className="mt-5 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Eslabones de semiconductores"
        >
          {items.map((it, i) => (
            <button
              key={it.k}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                i === active
                  ? "border-fxblue bg-fxblue text-white"
                  : "border-[var(--line)] bg-white hover:border-fxblue text-fxink"
              }`}
            >
              {it.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
