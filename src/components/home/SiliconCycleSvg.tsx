/** SVG técnico animado: flujos de CapEx WFE, obleas e inventarios convergiendo en el Ciclo del Silicio. */
export default function SiliconCycleSvg() {
  const drops = Array.from({ length: 12 }).map((_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return {
      x: 200 + Math.cos(a) * 48,
      y: 210 + Math.sin(a) * 48,
      dx: `${Math.cos(a) * 145}px`,
      dy: `${Math.sin(a) * 145}px`,
      d: `${(i % 6) * 0.65}s`,
      r: 6 + (i % 3) * 2,
    };
  });

  const strands = Array.from({ length: 8 }).map((_, i) => {
    const a = (i / 8) * Math.PI * 2 + 0.25;
    const x1 = 200 + Math.cos(a) * 34,
      y1 = 210 + Math.sin(a) * 34;
    const x2 = 200 + Math.cos(a) * 130,
      y2 = 210 + Math.sin(a) * 130;
    const mx = 200 + Math.cos(a + 0.45) * 85,
      my = 210 + Math.sin(a + 0.45) * 85;
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  });

  return (
    <div className="gel-scene relative mx-auto aspect-square w-full max-w-[450px]">
      <svg
        viewBox="0 0 400 420"
        className="h-full w-full"
        role="img"
        aria-label="Ilustración del Ciclo del Silicio: CapEx en equipos WFE, días de inventario DOI y expansión de márgenes IA"
      >
        <defs>
          <radialGradient id="sc-core" cx="45%" cy="40%" r="60%">
            <stop offset="0" stopColor="#6ee7b7" />
            <stop offset="0.55" stopColor="#0284c7" />
            <stop offset="1" stopColor="#06182c" />
          </radialGradient>
          <radialGradient id="sc-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="1" stopColor="#0093DD" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="210" r="188" fill="url(#sc-halo)" />
        <circle
          cx="200"
          cy="210"
          r="148"
          fill="none"
          stroke="rgba(56,189,248,0.2)"
          strokeDasharray="4 6"
        />

        {strands.map((d, i) => (
          <path
            key={i}
            d={d}
            className="fiber-strand"
            fill="none"
            stroke="#10b981"
            strokeOpacity="0.6"
            strokeWidth="2.8"
            strokeLinecap="round"
            style={{ animationDelay: `${i * 0.25}s` }}
          />
        ))}

        <g>
          <circle className="gel-blob" cx="200" cy="210" r="56" fill="url(#sc-core)" stroke="#38bdf8" strokeWidth="2" />
          <text
            x="200"
            y="206"
            textAnchor="middle"
            fontFamily="Outfit, sans-serif"
            fontSize="14"
            fontWeight="800"
            fill="#fff"
          >
            CICLO DEL
          </text>
          <text
            x="200"
            y="224"
            textAnchor="middle"
            fontFamily="Outfit, sans-serif"
            fontSize="15"
            fontWeight="800"
            fill="#fde047"
          >
            SILICIO
          </text>

          {drops.map((p, i) => (
            <circle
              key={i}
              className="drop"
              cx={p.x}
              cy={p.y}
              r={p.r}
              fill={i % 2 === 0 ? "#38bdf8" : "#fbbf24"}
              style={{
                ["--dx" as string]: p.dx,
                ["--dy" as string]: p.dy,
                animationDelay: p.d,
              }}
            />
          ))}
        </g>

        <g fontFamily="Outfit, sans-serif" fontSize="11.5" fontWeight="700">
          <g transform="translate(18 42)">
            <rect
              width="116"
              height="28"
              rx="14"
              fill="rgba(56,189,248,0.16)"
              stroke="rgba(56,189,248,0.55)"
            />
            <text x="58" y="18" textAnchor="middle" fill="#bae6fd">
              CapEx WFE &amp; Fab
            </text>
          </g>
          <g transform="translate(256 48)">
            <rect
              width="126"
              height="28"
              rx="14"
              fill="rgba(16,185,129,0.16)"
              stroke="rgba(16,185,129,0.55)"
            />
            <text x="63" y="18" textAnchor="middle" fill="#a7f3d0">
              Demanda IA Cloud
            </text>
          </g>
          <g transform="translate(124 372)">
            <rect
              width="152"
              height="28"
              rx="14"
              fill="rgba(251,191,36,0.16)"
              stroke="rgba(251,191,36,0.6)"
            />
            <text x="76" y="18" textAnchor="middle" fill="#fde68a">
              Días Inventario (DOI)
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
