"use client";

import { useCallback, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Escena interactiva arrastrable: Modo Day/Swing Trader (Corto Plazo) ↔ Modo Inversor Estructural (Largo Plazo). */
export default function TraderInvestorSlider() {
  const [v, setV] = useState(22);
  const [touched, setTouched] = useState(false);
  const scene = useRef<HTMLDivElement>(null);

  const t = v / 100;
  const investorMix = clamp((t - 0.35) / 0.55);
  const profileLabel =
    t < 0.34
      ? "Modo Day / Swing Trader"
      : t < 0.67
      ? "Modo Híbrido (Core + Táctico)"
      : "Modo Inversor Largo Plazo";

  const horizonText =
    t < 0.34
      ? "Sesiones de 1 a 15 días · Volatilidad Earnings, OpEx y Niveles SOX"
      : t < 0.67
      ? "Semanas a Trimestres · Estacionalidad Mensual + Guía de Ingresos"
      : "1 a 5+ Años · Fosos EUV/CUDA, ROIC, CapEx WFE y Ciclo del Silicio";

  const setupRecommendation =
    t < 0.34
      ? "Monitor Ultrawide 49\" + Stream Deck + UPS 1500VA"
      : t < 0.67
      ? "Mini PC Ryzen 32GB + Doble Monitor 4K + Stock Trader's Almanac"
      : "Lectura de 10-K + Libro Chip War + ETFs SMH/SOXX & Líderes de Foso";

  const fromPointer = useCallback((clientX: number) => {
    const el = scene.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setV(Math.round(clamp((clientX - r.left) / r.width) * 100));
    setTouched(true);
  }, []);

  return (
    <div className="daynight bg-[#061224] shadow-[0_40px_80px_-40px_rgba(6,18,36,0.75)] border border-slate-200/20">
      <div
        ref={scene}
        className="relative aspect-[4/5] cursor-ew-resize select-none sm:aspect-[16/8.5]"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") e.preventDefault();
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId))
              fromPointer(e.clientX);
          }
        }}
      >
        <svg
          viewBox="0 0 800 420"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="ti-trader" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#071a33" />
              <stop offset="55%" stopColor="#0b2d4d" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
            <linearGradient id="ti-investor" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#041b1d" />
              <stop offset="55%" stopColor="#063732" />
              <stop offset="100%" stopColor="#051326" />
            </linearGradient>
          </defs>

          <rect width="800" height="420" fill="url(#ti-trader)" />
          <rect
            width="800"
            height="420"
            fill="url(#ti-investor)"
            opacity={investorMix}
          />

          {/* Rejilla cuantitativa */}
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
            {[80, 150, 220, 290, 360].map((y) => (
              <line key={y} x1="0" y1={y} x2="800" y2={y} />
            ))}
            {[120, 260, 400, 540, 680].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="420" />
            ))}
          </g>

          {/* Velas japonesas (visibles en modo Trader) */}
          <g opacity={1 - investorMix * 0.8}>
            {[
              [90, 280, 230, true],
              [140, 250, 290, false],
              [190, 270, 210, true],
              [240, 215, 175, true],
              [290, 185, 225, false],
              [340, 220, 160, true],
              [390, 165, 130, true],
              [440, 140, 175, false],
              [490, 170, 120, true],
              [540, 125, 95, true],
            ].map(([x, openY, closeY, green], idx) => {
              const gx = Number(x);
              const oY = Number(openY);
              const cY = Number(closeY);
              const top = Math.min(oY, cY);
              const h = Math.max(12, Math.abs(cY - oY));
              const col = green ? "#38bdf8" : "#f43f5e";
              return (
                <g key={idx}>
                  <line
                    x1={gx + 10}
                    y1={top - 16}
                    x2={gx + 10}
                    y2={top + h + 16}
                    stroke={col}
                    strokeWidth="2.5"
                  />
                  <rect
                    x={gx}
                    y={top}
                    width="20"
                    height={h}
                    rx="3"
                    fill={col}
                  />
                </g>
              );
            })}
          </g>

          {/* Curva estructural compuesta (visible en modo Inversor) */}
          <g opacity={0.15 + investorMix * 0.85}>
            <path
              d="M 60 350 Q 220 330, 360 250 T 740 85 L 740 390 L 60 390 Z"
              fill="rgba(16,185,129,0.18)"
            />
            <path
              d="M 60 350 Q 220 330, 360 250 T 740 85"
              fill="none"
              stroke="#10b981"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {[
              [210, 316, "Ciclo WFE"],
              [430, 212, "Foso EUV & CUDA"],
              [670, 112, "Interés Compuesto IA"],
            ].map(([cx, cy, lbl], i) => (
              <g key={i}>
                <circle
                  cx={Number(cx)}
                  cy={Number(cy)}
                  r="7"
                  fill="#fbbf24"
                  stroke="#041b1d"
                  strokeWidth="2.5"
                />
                <text
                  x={Number(cx)}
                  y={Number(cy) - 14}
                  textAnchor="middle"
                  fill="#a7f3d0"
                  fontSize="12"
                  fontWeight="800"
                  fontFamily="Outfit, sans-serif"
                >
                  {String(lbl)}
                </text>
              </g>
            ))}
          </g>
        </svg>

        <div className="pointer-events-none absolute left-4 top-4 max-w-[85%] sm:max-w-[54%] rounded-2xl border border-white/25 bg-black/45 px-4 py-3 text-white backdrop-blur-md sm:left-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.15em] text-sky-300">
            Horizonte Activo ({v}%)
          </p>
          <p className="font-display text-lg sm:text-2xl font-extrabold">
            {profileLabel}
          </p>
          <p className="mt-1 text-xs text-white/80">{horizonText}</p>
        </div>

        <div className="pointer-events-none absolute right-4 bottom-12 sm:bottom-auto sm:top-6 max-w-[85%] sm:max-w-[40%] rounded-2xl border border-emerald-400/35 bg-black/45 px-4 py-3 text-left sm:text-right text-white backdrop-blur-md sm:right-6">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.15em] text-emerald-300">
            Kit Recomendado en RadarSemis
          </p>
          <p className="mt-0.5 font-display text-xs sm:text-sm font-bold leading-snug">
            {setupRecommendation}
          </p>
        </div>

        {!touched && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 animate-pulse whitespace-nowrap rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-fxink shadow-lg sm:bottom-5">
            ← Arrastra: de Day Trader a Inversor Estructural →
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 bg-[#051020] px-5 py-4 text-white sm:px-7 border-t border-white/10">
        <span className="text-xs font-bold text-sky-300 whitespace-nowrap">
          ⚡ Trader
        </span>
        <label className="sr-only" htmlFor="ti-range">
          Horizonte temporal entre Trader e Inversor
        </label>
        <input
          id="ti-range"
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => {
            setV(Number(e.target.value));
            setTouched(true);
          }}
        />
        <span className="text-xs font-bold text-emerald-300 whitespace-nowrap">
          🏛️ Inversor
        </span>
      </div>
    </div>
  );
}
