"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export type CatalystSlide = {
  img: string;
  tag: string;
  t: string;
  d: string;
  href: string;
  alt: string;
};

export default function CatalystsCarousel({
  items,
}: {
  items: CatalystSlide[];
}) {
  const track = useRef<HTMLDivElement>(null);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("a") as HTMLElement | null;
    el.scrollBy({
      left: dir * ((card?.offsetWidth || 300) + 20),
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <div className="absolute -top-20 right-0 hidden gap-2 sm:flex">
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => go(d as 1 | -1)}
            className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] bg-white text-xl text-fxink shadow-sm transition hover:border-fxblue hover:text-fxblue cursor-pointer"
            aria-label={d < 0 ? "Anterior" : "Siguiente"}
          >
            {d < 0 ? "←" : "→"}
          </button>
        ))}
      </div>

      <div
        ref={track}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto scroll-smooth px-4 pb-4"
        data-lenis-prevent-horizontal
      >
        {items.map((m, i) => (
          <Link
            key={m.t}
            href={m.href}
            className="card group relative w-[78%] shrink-0 snap-start overflow-hidden sm:w-[44%] lg:w-[calc(25%-15px)]"
            data-reveal
            data-reveal-delay={String(Math.min(i, 3))}
          >
            <div className="relative aspect-[4/5] bg-[#061426]">
              <Image
                src={m.img}
                alt={m.alt}
                fill
                sizes="(max-width:640px) 78vw, (max-width:1024px) 44vw, 290px"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04101f]/95 via-[#04101f]/35 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-fxink shadow">
                0{i + 1} · {m.tag}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                  {m.t}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                  {m.d}
                </p>
                <span className="mt-3 inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                  Ver análisis →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
