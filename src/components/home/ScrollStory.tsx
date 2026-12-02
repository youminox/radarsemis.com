"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    n: "01",
    t: "Diseño EDA & Propiedad Intelectual (Synopsys, Cadence, ARM)",
    d: "Todo chip de IA nace como arquitectura lógica verificada con software EDA antes de tocar una sola fábrica.",
  },
  {
    n: "02",
    t: "Litografía EUV 13.5 nm sobre Oblea de 300 mm (ASML & TSMC)",
    d: "Pulsos láser sobre gotas de estaño graban transistores de 2nm y 3nm GAAFET con precisión atómica.",
  },
  {
    n: "03",
    t: "Empaquetado Avanzado CoWoS + Memoria HBM3E/HBM4",
    d: "El verdadero cuello de botella de Wall Street: unir el die GPU con pilas DRAM de Micron y SK Hynix sobre interposer de silicio.",
  },
  {
    n: "04",
    t: "Clusters Hyperscaler & Expansión de BPA en Nasdaq / SOX",
    d: "Cuando Microsoft, Meta, AWS y Google despliegan racks completos, los márgenes brutos superan el 70% y revalorizan el sector.",
  },
];

/** Escena fijada con GSAP ScrollTrigger: del lingote/oblea a litografía EUV, CoWoS HBM y rally en Nasdaq. */
export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let io: IntersectionObserver | null = null;

    const init = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        if (reduce) {
          gsap.set(q(".wafer-grid, .euv-beam, .hbm-stack, .nasdaq-curve, .step"), {
            opacity: 1,
          });
          gsap.set(q(".bar"), { scaleX: 1 });
          return;
        }
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=2100",
            scrub: 0.7,
            pin: q(".pin")[0],
            anticipatePin: 1,
          },
        });

        tl.to(q(".step-0"), { opacity: 1, duration: 0.25 }, 0)
          .to(q(".step-0 .dot"), { backgroundColor: "#0093dd", color: "#fff", duration: 0.25 }, 0)
          .fromTo(q(".wafer-base"), { scale: 0.82, opacity: 0.3 }, { scale: 1, opacity: 1, svgOrigin: "210 230", duration: 0.8 }, 0)
          .to(q(".wafer-grid"), { opacity: 1, duration: 0.7 }, 0.2)
          .to(q(".step-1"), { opacity: 1, duration: 0.25 }, 1)
          .to(q(".step-1 .dot"), { backgroundColor: "#38bdf8", color: "#041326", duration: 0.25 }, 1)
          .fromTo(q(".euv-beam"), { opacity: 0, scaleY: 0 }, { opacity: 0.95, scaleY: 1, svgOrigin: "210 40", duration: 0.5 }, 1.05)
          .to(q(".euv-ring"), { rotate: 180, svgOrigin: "210 230", opacity: 1, duration: 0.9 }, 1.1)
          .to(q(".euv-beam"), { opacity: 0.15, duration: 0.3 }, 1.9)
          .to(q(".step-2"), { opacity: 1, duration: 0.25 }, 2)
          .to(q(".step-2 .dot"), { backgroundColor: "#f59e0b", color: "#1c1202", duration: 0.25 }, 2)
          .fromTo(q(".hbm-stack"), { y: -45, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.6 }, 2.1)
          .to(q(".step-3"), { opacity: 1, duration: 0.25 }, 3)
          .to(q(".step-3 .dot"), { backgroundColor: "#10b981", color: "#032219", duration: 0.25 }, 3)
          .fromTo(q(".nasdaq-curve"), { strokeDashoffset: 420, opacity: 0.2 }, { strokeDashoffset: 0, opacity: 1, duration: 0.8 }, 3.05)
          .to(q(".done"), { opacity: 1, y: 0, duration: 0.4 }, 3.3)
          .to(q(".bar"), { scaleX: 1, duration: 3.8 }, 0);
      }, el);
    };

    io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io?.disconnect();
          init();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io?.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="cadena-de-valor-silicio"
      ref={root}
      className="relative bg-gradient-to-b from-white via-fxsky to-white"
    >
      <div className="pin flex min-h-[100svh] items-center overflow-hidden py-10 lg:py-14">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="eyebrow">Anatomía de una Tesis de Inversión</span>
            <h2 className="section-title mt-3 text-fxink">
              Del átomo de silicio al{" "}
              <span className="text-fxblue">trillón en el Nasdaq.</span>
            </h2>
            <div className="mt-4 h-1.5 w-full max-w-md overflow-hidden rounded bg-[var(--line)]">
              <div className="bar h-full origin-left scale-x-0 bg-gradient-to-r from-fxblue via-amber-400 to-fxlime" />
            </div>
            <ol className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-4">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  className={`step step-${i} flex gap-4`}
                  style={{ opacity: 0.55 }}
                >
                  <span className="dot grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white font-display font-extrabold text-fxink shadow-md border border-[var(--line)]">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-display text-base font-bold sm:text-lg text-fxink">
                      {s.t}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--muted)]">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p
              className="done mt-5 hidden text-xs font-semibold text-emerald-800 sm:block"
              style={{ opacity: 0, transform: "translateY(10px)" }}
            >
              ✓ Entender en qué eslabón se concentra el cuello de botella permite anticipar qué acción captura el margen bruto.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[440px]">
            <svg
              viewBox="0 0 420 450"
              className="w-full drop-shadow-[0_30px_50px_rgba(6,24,48,0.28)]"
              role="img"
              aria-label="Diagrama animado: oblea de silicio 300mm, haz láser EUV, memorias HBM y curva de beneficios en bolsa"
            >
              <defs>
                <linearGradient id="ss-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#051326" />
                  <stop offset="55%" stopColor="#09203a" />
                  <stop offset="100%" stopColor="#052925" />
                </linearGradient>
                <radialGradient id="wafer-grad" cx="40%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#0284c7" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
                </radialGradient>
                <linearGradient id="euv-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a5f3fc" />
                  <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect width="420" height="450" rx="34" fill="url(#ss-bg)" />

              {/* Anillo exterior EUV */}
              <circle
                className="euv-ring"
                cx="210"
                cy="235"
                r="152"
                fill="none"
                stroke="#38bdf8"
                strokeOpacity="0.4"
                strokeWidth="2"
                strokeDasharray="10 8"
                opacity="0.3"
              />

              {/* Oblea 300mm */}
              <g className="wafer-base">
                <circle
                  cx="210"
                  cy="235"
                  r="128"
                  fill="url(#wafer-grad)"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />
                <g className="wafer-grid" opacity="0.15" stroke="#7dd3fc" strokeWidth="0.9">
                  {[-80, -40, 0, 40, 80].map((off) => (
                    <g key={off}>
                      <line x1={100} y1={235 + off} x2={320} y2={235 + off} />
                      <line x1={210 + off} y1={125} x2={210 + off} y2={345} />
                    </g>
                  ))}
                </g>
              </g>

              {/* Haz láser EUV */}
              <polygon
                className="euv-beam"
                points="195,28 225,28 275,235 145,235"
                fill="url(#euv-grad)"
                opacity="0"
              />
              <rect x="172" y="18" width="76" height="16" rx="8" fill="#38bdf8" />
              <text
                x="210"
                y="29"
                textAnchor="middle"
                fontSize="9"
                fontWeight="800"
                fill="#041326"
                fontFamily="Outfit, sans-serif"
              >
                EUV 13.5nm
              </text>

              {/* CoWoS Interposer + GPU Die + 4 HBM Stacks */}
              <g className="hbm-stack" opacity="0">
                <rect
                  x="146"
                  y="182"
                  width="128"
                  height="106"
                  rx="12"
                  fill="#061527"
                  stroke="#fbbf24"
                  strokeWidth="2.2"
                />
                <rect
                  x="176"
                  y="198"
                  width="68"
                  height="74"
                  rx="6"
                  fill="#0ea5e9"
                  fillOpacity="0.28"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <text
                  x="210"
                  y="239"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#fff"
                  fontFamily="Outfit, sans-serif"
                >
                  AI GPU
                </text>
                {[
                  [154, 198],
                  [154, 240],
                  [250, 198],
                  [250, 240],
                ].map(([hx, hy], idx) => (
                  <g key={idx}>
                    <rect
                      x={hx}
                      y={hy}
                      width="16"
                      height="32"
                      rx="3"
                      fill="#f59e0b"
                    />
                    <text
                      x={hx + 8}
                      y={hy + 19}
                      textAnchor="middle"
                      fontSize="6.5"
                      fontWeight="800"
                      fill="#051326"
                    >
                      HBM
                    </text>
                  </g>
                ))}
              </g>

              {/* Curva alcista Nasdaq / SOX */}
              <path
                className="nasdaq-curve"
                d="M 48 395 L 105 378 L 152 386 L 208 338 L 258 348 L 316 284 L 374 232"
                fill="none"
                stroke="#10b981"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="420"
                strokeDashoffset="420"
              />
              <g transform="translate(274 396)">
                <rect
                  width="118"
                  height="28"
                  rx="14"
                  fill="rgba(16,185,129,0.2)"
                  stroke="#10b981"
                />
                <text
                  x="59"
                  y="18"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#6ee7b7"
                  fontFamily="Outfit, sans-serif"
                >
                  SOX &amp; NASDAQ BPA
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
