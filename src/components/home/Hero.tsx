"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef } from "react";
import HeroSearch from "../HeroSearch";

/** Partículas en canvas (cian litográfico, esmeralda alcista, ámbar oblea) repelidas por el puntero. */
function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let running = false;
    let w = 0,
      h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const COLORS = [
      "56,189,248",
      "0,147,221",
      "16,185,129",
      "52,211,153",
      "251,191,36",
      "244,63,94",
    ];
    const N = w < 700 ? 44 : 108;
    const ps = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.26,
      vy: -Math.random() * 0.34 - 0.05,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      a: Math.random() * 0.55 + 0.25,
    }));
    let mx = -999,
      my = -999;
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        const dx = p.x - mx,
          dy = p.y - my,
          d2 = dx * dx + dy * dy;
        if (d2 < 16000) {
          const f = (16000 - d2) / 16000;
          p.vx += (dx / 4000) * f;
          p.vy += (dy / 4000) * f;
        }
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 - 0.006;
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const play = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ric = (window as any).requestIdleCallback || ((f: () => void) => setTimeout(f, 300));
    ric(() => io.observe(c));
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      pause();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute inset-0 -z-[1] h-full w-full"
      aria-hidden
    />
  );
}

export default function Hero({ heroImg }: { heroImg: string }) {
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `rotateY(${cx}deg) rotateX(${cy}deg)`;
      if (Math.abs(tx - cx) > 0.01 || Math.abs(ty - cy) > 0.01) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / window.innerWidth - 0.5) * 20;
      ty = -(e.clientY / window.innerHeight - 0.5) * 14;
      kick();
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tx = Math.max(-14, Math.min(14, e.gamma / 2));
      ty = Math.max(-10, Math.min(10, (e.beta - 45) / 3));
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onOrient, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onOrient);
    };
  }, []);

  const words = ["RadarSemis", "Wall", "Street"];

  return (
    <section className="hero min-h-[100svh] pt-[68px]">
      <div className="hero-aurora" />
      <div className="hero-grid" />
      <Particles />
      <div className="wrap grid min-h-[calc(100svh-68px)] items-center gap-10 py-12 lg:grid-cols-[1.12fr_1fr] lg:py-10">
        <div className="relative z-10">
          <span className="chip">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Diario de Semiconductores · Estadística Histórica Dow, Nasdaq &amp; SOX
          </span>

          <h1 className="hero-title mt-5">
            <span className="block">
              {words.map((w, i) => (
                <span key={w}>
                  <span
                    className="hw"
                    style={{ animationDelay: `${0.08 + i * 0.12}s, ${-i * 1.2}s` }}
                  >
                    {w}
                  </span>
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </span>{" "}
            <span className="mt-3.5 block text-[0.38em] font-bold leading-[1.24] tracking-[-0.02em] text-white/92">
              {["Inteligencia", "diaria", "en", "chips,", "probabilidades", "bursátiles"].map(
                (w, i) => (
                  <Fragment key={w + i}>
                    <span className="reveal-word">
                      <span style={{ animationDelay: `${0.42 + i * 0.06}s` }}>{w}</span>
                    </span>{" "}
                  </Fragment>
                )
              )}
              <span className="reveal-word">
                <span style={{ animationDelay: "0.82s" }} className="text-amber-300">
                  y hardware IA de alto nivel
                </span>
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-white/75">
            Seguimiento en tiempo real de{" "}
            <strong className="text-white">
              NVIDIA, TSMC, ASML, Broadcom, AMD y Micron
            </strong>
            , análisis estadístico multidecadal de cierres semanales y mensuales en bolsa, y
            guías técnicas de workstations IA y setups de trading en Amazon.
          </p>

          <HeroSearch />

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#noticias-en-vivo"
              className="btn btn-lime shine text-sm sm:text-base"
              data-magnetic
            >
              🔴 Ver 6 Noticias de Hoy
            </a>
            <a
              href="#laboratorio-estadistico"
              className="btn btn-glass text-sm sm:text-base"
              data-magnetic
            >
              📊 Estadística de Esta Semana →
            </a>
            <Link
              href="/monitores-y-setup-para-traders/"
              className="btn btn-glass text-sm hidden sm:inline-flex"
              data-magnetic
            >
              🖥️ Setup Trader Amazon
            </Link>
          </div>

          <ul
            className="mt-8 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3"
            aria-label="Indicadores clave del portal"
          >
            {[
              ["6 / día", "Crónicas", "Mañana y tarde"],
              ["50 años", "Series", "Dow · Nasdaq · SOX"],
              ["1,000", "Análisis", "Cero canibalización"],
            ].map(([v, u, l], i) => (
              <li
                key={l}
                className="glass px-3 py-3 sm:px-4"
                style={{
                  animation: `wordup .8s ${0.85 + i * 0.1}s cubic-bezier(.2,.8,.2,1) both`,
                }}
              >
                <p className="font-display text-lg font-extrabold text-white sm:text-2xl">
                  {v}
                  <span className="ml-1 text-xs font-bold text-emerald-300 hidden sm:inline">
                    {u}
                  </span>
                </p>
                <p className="text-[0.72rem] leading-tight text-white/70 sm:text-xs">{l}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="tilt-stage relative z-10 mx-auto w-full max-w-[560px]">
          <div ref={card} className="tilt-card relative">
            <div className="tilt-glow" />
            <div className="halo-ring" />
            <div className="relative" style={{ transform: "translateZ(50px)" }}>
              <div className="float-y overflow-hidden rounded-3xl border border-white/20 bg-[#071629] shadow-[0_40px_70px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={heroImg}
                    alt="Oblea de silicio de 300mm bajo litografía EUV y pantallas bursátiles del índice de semiconductores SOX y Nasdaq"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 75vw, 560px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04101f]/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/25 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                        ● Cobertura Institucional
                      </span>
                      <p className="mt-1 font-display text-base sm:text-lg font-extrabold leading-tight">
                        Del nodo 2nm GAAFET y CoWoS a tu tesis en Nasdaq
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="price-badge -right-2 -top-5 sm:right-2 sm:-top-6"
              aria-label="6 noticias diarias de semiconductores y cron semanal estadístico"
            >
              <svg viewBox="0 0 126 126" aria-hidden>
                <defs>
                  <path
                    id="pb-circle"
                    d="M63,63 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
                  />
                </defs>
                <text
                  fontSize="8.8"
                  fontWeight="800"
                  fill="#032219"
                  fontFamily="Outfit, sans-serif"
                >
                  <textPath href="#pb-circle" textLength="308" lengthAdjust="spacing">
                    RADAR EN VIVO · DOW · NASDAQ · SOX · 6 NOTICIAS / DÍA ·
                  </textPath>
                </text>
              </svg>
              <div className="relative">
                <p className="font-display text-[1.45rem] font-extrabold leading-none">
                  SOX · IA
                </p>
                <p className="mt-0.5 text-[0.62rem] font-extrabold uppercase">
                  Tiempo Real
                </p>
              </div>
            </div>

            <div
              className="absolute -left-2 -bottom-5 hidden rounded-2xl border border-white/15 bg-[#061325]/90 px-4 py-3 shadow-xl backdrop-blur sm:block"
              style={{ transform: "translateZ(80px)" }}
            >
              <p className="text-[0.66rem] uppercase tracking-wider text-sky-300 font-bold">
                Tickers Vigilados 24/7
              </p>
              <p className="font-display text-sm font-extrabold text-white">
                NVDA · TSM · ASML · AVGO · AMD · MU
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
