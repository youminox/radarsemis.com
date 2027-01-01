"use client";

import { useEffect, useState } from "react";
import {
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  CATALOG,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  type AmazonBundleResponse,
  type AmazonLiveItem,
  ensureAmazonTag,
  fetchAmazonBundleES,
  formatAmazonUpdatedAt,
  getLatestFetchedAt,
  resolveLiveProductFromBundle,
} from "@/lib/amazon-creators-client";
import { trackClick } from "@/lib/client-constants";

const REGION_SYNC_EVENT = "rs:amazon-region-change";

const TABS: {
  id: string;
  label: string;
  products: AmazonProductRecommendation[];
}[] = [
  {
    id: "setup",
    label: "🖥️ Monitores & Setup Trader",
    products: [
      CATALOG.SAMSUNG_ODYSSEY_G9_49,
      CATALOG.DELL_ULTRASHARP_4K_TRADING,
      CATALOG.CYBERPOWER_UPS_1500VA,
      CATALOG.ELGATO_STREAM_DECK_TRADING,
    ],
  },
  {
    id: "ai-hw",
    label: "⚡ GPUs IA, CPUs & Mini PCs",
    products: [
      CATALOG.NVIDIA_RTX_AI_GPU,
      CATALOG.AMD_RYZEN_9_CPU,
      CATALOG.TRADING_MINI_PC_RYZEN,
      CATALOG.JETSON_ORIN_NANO_SUPER,
    ],
  },
  {
    id: "mem",
    label: "💾 Memoria DDR5 & NVMe",
    products: [
      CATALOG.CRUCIAL_T705_GEN5_SSD,
      CATALOG.CORSAIR_DDR5_64GB_KIT,
      CATALOG.TRADING_MINI_PC_RYZEN,
      CATALOG.CYBERPOWER_UPS_1500VA,
    ],
  },
  {
    id: "books",
    label: "📚 Libros Chips & Quant",
    products: [
      CATALOG.CHIP_WAR_BOOK,
      CATALOG.STOCK_TRADERS_ALMANAC,
      CATALOG.JIM_SIMONS_QUANT_BOOK,
      CATALOG.MURPHY_TECHNICAL_ANALYSIS,
    ],
  },
];

function HubProductPhoto({
  imageUrl,
  alt,
}: {
  imageUrl?: string | null;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  if (!imageUrl || failed) return null;

  return (
    <div className="mt-3.5 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  );
}

export default function AmazonHardwareHub() {
  const [tab, setTab] = useState("setup");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [screens, setScreens] = useState(3);
  const [bundle, setBundle] = useState<AmazonBundleResponse | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onSync = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom.detail === "US" || custom.detail === "ES") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_SYNC_EVENT, onSync);
    return () => window.removeEventListener(REGION_SYNC_EVENT, onSync);
  }, []);

  const changeRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    try {
      window.localStorage.setItem("rs_amazon_region_v2", next);
      window.dispatchEvent(
        new CustomEvent<AmazonStoreRegion>(REGION_SYNC_EVENT, { detail: next })
      );
    } catch {
      // ignore
    }
  };

  const activeGroup = TABS.find((t) => t.id === tab) || TABS[0];

  useEffect(() => {
    if (region !== "ES") {
      setBundle(null);
      return;
    }

    let cancelled = false;
    const asins: string[] = [];
    const searchQueries: string[] = [];
    for (const prod of activeGroup.products) {
      if (prod.asinES) asins.push(prod.asinES);
      else if (prod.queryES) searchQueries.push(prod.queryES);
    }

    fetchAmazonBundleES({
      asins,
      search_queries: searchQueries,
      partner_tag: AMAZON_TAG_ES,
    }).then((res) => {
      if (!cancelled) setBundle(res);
    });

    return () => {
      cancelled = true;
    };
  }, [region, activeGroup]);

  const storeName =
    region === "US" ? "Amazon.com (EE. UU.)" : "Amazon.es (España)";
  const activeTag = region === "US" ? AMAZON_TAG_US : AMAZON_TAG_ES;

  const recommendedPowerVa =
    screens <= 2 ? "1000VA – 1350VA" : "1500VA Sinewave";
  const recommendedRam = screens <= 2 ? "32 GB DDR5" : "64 GB DDR5 Dual-Channel";

  const resolvedItems: Array<AmazonLiveItem | null> =
    region === "ES" && bundle?.live
      ? activeGroup.products.map(
          (prod) => resolveLiveProductFromBundle(prod, bundle).item
        )
      : [];
  const updatedAtLabel =
    region === "ES" && bundle?.live
      ? formatAmazonUpdatedAt(getLatestFetchedAt(resolvedItems))
      : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                tab === t.id
                  ? "bg-fxblue text-white shadow-md"
                  : "bg-white border border-[var(--line)] text-fxink hover:border-fxblue"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-white p-1 text-xs font-bold">
          <span className="px-2 text-[var(--muted)]">Tienda:</span>
          <button
            type="button"
            onClick={() => changeRegion("US")}
            className={`rounded-full px-3 py-1 transition cursor-pointer ${
              region === "US"
                ? "bg-amber-400 text-slate-950 font-extrabold"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            🇺🇸 Amazon.com
          </button>
          <button
            type="button"
            onClick={() => changeRegion("ES")}
            className={`rounded-full px-3 py-1 transition cursor-pointer ${
              region === "ES"
                ? "bg-amber-400 text-slate-950 font-extrabold"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            🇪🇸 Amazon.es
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {activeGroup.products.map((prod) => {
          const fallbackUrl = buildAmazonUrl(prod, region);
          const { item: liveItem, alternatives } =
            region === "ES" && bundle?.live
              ? resolveLiveProductFromBundle(prod, bundle)
              : { item: null, alternatives: [] };

          const liveImg =
            liveItem?.image_large_url || liveItem?.image_medium_url || null;
          const url =
            region === "ES" && liveItem?.detail_page_url
              ? ensureAmazonTag(
                  liveItem.detail_page_url,
                  AMAZON_TAG_ES,
                  fallbackUrl
                )
              : fallbackUrl;

          return (
            <div
              key={prod.id}
              className="card spot flex flex-col justify-between p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-fxsky px-3 py-1 text-xs font-extrabold text-fxbluedeep">
                  {prod.badge}
                </span>

                <HubProductPhoto imageUrl={liveImg} alt={prod.title} />

                <h3 className="mt-3 font-display text-xl font-extrabold text-fxink leading-snug">
                  {prod.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
                  {prod.subtitle}
                </p>

                {region === "ES" && bundle?.live && liveItem && (
                  <div className="mt-3">
                    {liveItem.is_out_of_stock ? (
                      <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                        <p className="font-extrabold">
                          ⚠️ Temporalmente sin stock en Amazon.es
                        </p>
                        {alternatives.length > 0 && (
                          <div className="mt-2 space-y-1.5">
                            {alternatives.slice(0, 2).map((alt) => {
                              const altUrl = ensureAmazonTag(
                                alt.detail_page_url,
                                AMAZON_TAG_ES,
                                `https://www.amazon.es/dp/${alt.asin}?tag=${AMAZON_TAG_ES}`
                              );
                              return (
                                <a
                                  key={alt.asin}
                                  href={altUrl}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() =>
                                    trackClick({
                                      article_slug: `home-hub-alt-${alt.asin}`,
                                      article_title: alt.title || alt.asin,
                                      category: "amazon",
                                      target_url: altUrl,
                                    })
                                  }
                                  className="flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-white px-2.5 py-1.5 text-[11px] hover:border-amber-400"
                                >
                                  <span className="truncate font-bold text-slate-900">
                                    {alt.title || alt.asin}
                                  </span>
                                  <span className="shrink-0 font-extrabold text-emerald-700">
                                    {alt.price_display || "✓ En stock"}
                                  </span>
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ) : liveItem.price_display ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-2xl font-extrabold text-fxink">
                          {liveItem.price_display}
                        </span>
                        {liveItem.list_price_display &&
                          liveItem.list_price_display !==
                            liveItem.price_display && (
                            <span className="text-xs text-slate-400 line-through">
                              {liveItem.list_price_display}
                            </span>
                          )}
                        {liveItem.savings_percentage &&
                          liveItem.savings_percentage > 0 && (
                            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-extrabold text-white">
                              -{liveItem.savings_percentage}%
                            </span>
                          )}
                        {liveItem.in_stock && (
                          <span className="rounded-full border border-emerald-200 bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
                            ✓ En stock
                          </span>
                        )}
                      </div>
                    ) : null}
                  </div>
                )}

                {prod.specs && (
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-50 p-3 text-xs border border-[var(--line)]">
                    <div>
                      <span className="text-[var(--muted)] block">
                        Arquitectura
                      </span>
                      <strong className="text-fxink">
                        {prod.specs.architecture}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[var(--muted)] block">
                        Métrica Clave
                      </span>
                      <strong className="text-fxblue">
                        {prod.specs.keyMetric}
                      </strong>
                    </div>
                  </div>
                )}
                <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-fxink">
                  {prod.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-extrabold text-fxlime">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--line)]">
                <a
                  href={url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  onClick={() =>
                    trackClick({
                      article_slug: `home-hub-${prod.id}`,
                      article_title: prod.title,
                      category: "amazon",
                      target_url: url,
                    })
                  }
                  className="btn btn-amber shine w-full text-sm !py-3"
                >
                  <span>{prod.ctaLabel}</span>
                  <span aria-hidden>↗</span>
                </a>
                <p className="mt-1.5 text-center text-[11px] text-[var(--muted)]">
                  Enlace verificado a {storeName} ({activeTag})
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {region === "ES" && updatedAtLabel && (
        <p className="text-center text-xs text-[var(--muted)]">
          Precios y disponibilidad de Amazon.es actualizados el {updatedAtLabel}.
          Los precios y el stock pueden variar en el momento de la compra ·
          Afiliado oficial Amazon ({AMAZON_TAG_ES}).
        </p>
      )}

      {/* Configurador interactivo rápido de Estación de Trading & IA */}
      <div className="rounded-3xl bg-gradient-to-br from-[#051326] via-[#09213c] to-[#052925] p-6 sm:p-8 text-white shadow-xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              ⚙️ Dimensionador Rápido de Mesa Operativa
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold">
              ¿Cuántas pantallas simultáneas usas para operar o programar IA?
            </h3>
            <p className="mt-2 text-sm text-white/75">
              Desliza el selector para calcular la memoria RAM mínima sin cuellos de
              botella en gráficos multi-activo y el respaldo eléctrico UPS (SAI)
              recomendado ante cortes de energía.
            </p>
            <label
              htmlFor="rs-screens"
              className="mt-5 flex items-center justify-between text-sm font-bold"
            >
              <span>Pantallas 4K / QHD conectadas</span>
              <span className="rounded-full bg-white/15 px-3.5 py-1 font-display text-lg text-amber-300">
                {screens} {screens === 1 ? "monitor" : "monitores"}
              </span>
            </label>
            <input
              id="rs-screens"
              type="range"
              min={1}
              max={6}
              step={1}
              value={screens}
              onChange={(e) => setScreens(Number(e.target.value))}
              className="mt-3 w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="glass p-4">
              <p className="text-[11px] uppercase tracking-wider text-white/60">
                Memoria Ideal
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-sky-300">
                {recommendedRam}
              </p>
            </div>
            <div className="glass p-4">
              <p className="text-[11px] uppercase tracking-wider text-white/60">
                Respaldo UPS
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-amber-300">
                {recommendedPowerVa}
              </p>
            </div>
            <div className="glass p-4 border-emerald-400/40 bg-emerald-500/10">
              <p className="text-[11px] uppercase tracking-wider text-white/60">
                Formato Óptimo
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-emerald-300">
                {screens >= 3 ? "Ultrawide 49\" + 4K" : "Panel 4K IPS Hub"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
