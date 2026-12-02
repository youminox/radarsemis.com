"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import categories from "@/data/categories.json";
import { OPEN_CHAT_EVENT } from "@/lib/client-constants";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl">
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <Link href="/" aria-label="RadarSemis.com — Inicio">
          <Logo />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-6 text-[0.9rem] font-semibold text-fxink"
        >
          <Link
            href="/noticias/"
            className="inline-flex items-center gap-1.5 font-bold text-fxink hover:text-fxblue transition"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Noticias Chips</span>
          </Link>
          <Link
            href="/estadisticas-mercado/"
            className="hover:text-fxblue transition"
          >
            Estadística Bolsa
          </Link>
          <Link
            href="/empresas-semiconductores/"
            className="hover:text-fxblue transition"
          >
            Empresas
          </Link>
          <Link
            href="/etfs-e-indices-semiconductores/"
            className="hover:text-fxblue transition"
          >
            ETFs &amp; SOX
          </Link>
          <Link
            href="/monitores-y-setup-para-traders/"
            className="hover:text-fxblue transition"
          >
            Setup Trading
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setCatsOpen(true)}
            onMouseLeave={() => setCatsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatsOpen((v) => !v)}
              className="inline-flex items-center gap-1 hover:text-fxblue transition cursor-pointer py-2"
              aria-expanded={catsOpen}
            >
              <span>Categorías</span>
              <span className="text-xs opacity-70" aria-hidden>
                ▾
              </span>
            </button>
            {catsOpen && (
              <div className="absolute right-0 top-full w-[560px] rounded-3xl border border-[var(--line)] bg-white p-4 shadow-2xl grid grid-cols-2 gap-1.5">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}/`}
                    onClick={() => setCatsOpen(false)}
                    className="rounded-xl p-2.5 hover:bg-fxsky transition"
                  >
                    <p className="font-display text-xs font-extrabold text-fxink">
                      {c.name}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--muted)]">
                      {c.description}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT))
            }
            className="btn btn-buy shine !px-4 !py-2 text-xs sm:text-sm cursor-pointer"
          >
            <span aria-hidden>🤖</span>
            <span>Analista IA</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--line)] text-fxink lg:hidden cursor-pointer"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--line)] bg-white px-5 pb-6 pt-4 lg:hidden max-h-[82vh] overflow-y-auto">
          <div className="grid gap-2 text-sm font-bold">
            <Link
              href="/noticias/"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl bg-fxsky px-3.5 py-2.5 text-fxink"
            >
              <span>🔴 Noticias de Semiconductores en Vivo</span>
              <span>→</span>
            </Link>
            <Link
              href="/estadisticas-mercado/"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl bg-emerald-50 px-3.5 py-2.5 text-emerald-950"
            >
              <span>📊 Estadística Semanal Dow, Nasdaq &amp; SOX</span>
              <span>→</span>
            </Link>
          </div>
          <p className="mt-4 mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
            12 Categorías Especializadas
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}/`}
                onClick={() => setOpen(false)}
                className="rounded-xl border border-[var(--line)] px-3 py-2 text-xs font-semibold text-fxink hover:bg-fxsky"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
