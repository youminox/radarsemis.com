export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-sky-400/40 bg-gradient-to-br from-[#061529] via-[#0c2645] to-[#052e2b] shadow-md"
        aria-hidden
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none">
          <rect x="9" y="9" width="18" height="18" rx="4" stroke="#38bdf8" strokeWidth="2" />
          <path
            d="M13 5v4M18 5v4M23 5v4M13 27v4M18 27v4M23 27v4M5 13h4M5 18h4M5 23h4M27 13h4M27 18h4M27 23h4"
            stroke="#38bdf8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12.5 21.5l3.5-4.5 3 2.5 4.5-6"
            stroke="#10b981"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="23.5" cy="13.5" r="1.8" fill="#fbbf24" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.15rem] font-extrabold tracking-tight ${
            dark ? "text-white" : "text-fxink"
          }`}
        >
          Radar<span className="text-fxblue">Semis</span>
          <span className="text-fxlime">.com</span>
        </span>
        <span
          className={`mt-0.5 text-[0.64rem] font-bold uppercase tracking-[0.14em] ${
            dark ? "text-white/65" : "text-[var(--muted)]"
          }`}
        >
          Chips · Bolsa · IA & Hardware
        </span>
      </span>
    </span>
  );
}
