"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AmazonProductRecommendation,
  AmazonStoreRegion,
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";
import {
  type AmazonBundleResponse,
  type AmazonLiveItem,
  type AmazonVariation,
  ensureAmazonTag,
  fetchAmazonBundleES,
  fetchAmazonVariationsES,
  formatAmazonUpdatedAt,
  getLatestFetchedAt,
  resolveLiveProductFromBundle,
} from "@/lib/amazon-creators-client";
import { trackClick } from "@/lib/client-constants";

const REGION_SYNC_EVENT = "rs:amazon-region-change";

interface AmazonAffiliateBoxProps {
  variant: "verdict" | "vs" | "inline" | "showcase" | "sidebar";
  sectionTitle: string;
  sectionSubtitle: string;
  products: AmazonProductRecommendation[];
  vsCompetitor?: AmazonProductRecommendation;
  source?: string;
}

function CategoryIcon({
  type,
  size = "md",
}: {
  type: AmazonProductRecommendation["categoryType"];
  size?: "sm" | "md" | "lg";
}) {
  const icons: Record<AmazonProductRecommendation["categoryType"], string> = {
    "books-quant": "📚",
    "trading-setup": "🖥️",
    "gpu-ai": "⚡",
    "cpu-minipc": "🔬",
    "memory-storage": "💾",
    "edge-fpga": "🤖",
  };
  const dims =
    size === "sm"
      ? "h-10 w-10 text-lg rounded-lg"
      : size === "lg"
        ? "h-20 w-20 text-4xl rounded-2xl"
        : "h-12 w-12 text-2xl rounded-xl";
  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-sky-500/15 text-sky-900 border border-sky-300/60 ${dims}`}
    >
      {icons[type] || "📦"}
    </div>
  );
}

function ProductMediaFrame({
  imageUrl,
  alt,
  categoryType,
  boxClass = "h-36 w-full",
  fallbackSize = "md",
}: {
  imageUrl?: string | null;
  alt: string;
  categoryType: AmazonProductRecommendation["categoryType"];
  boxClass?: string;
  fallbackSize?: "sm" | "md" | "lg";
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  if (!imageUrl || failed) {
    return <CategoryIcon type={categoryType} size={fallbackSize} />;
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-sm ${boxClass}`}
    >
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

interface EffectiveLiveState {
  imageUrl: string | null;
  priceDisplay: string | null;
  listPriceDisplay: string | null;
  savingsPercentage: number | null;
  inStock: boolean;
  isOutOfStock: boolean;
  url: string;
  fetchedAt: string | null;
  isLive: boolean;
  alternatives: AmazonLiveItem[];
}

function getEffectiveLiveState(
  prod: AmazonProductRecommendation,
  region: AmazonStoreRegion,
  bundle: AmazonBundleResponse | null,
  extraSearches: Record<string, AmazonLiveItem[]>,
  selectedVariation: AmazonVariation | null
): EffectiveLiveState {
  const fallbackUrl = buildAmazonUrl(prod, region);
  if (region !== "ES" || !bundle?.live) {
    return {
      imageUrl: null,
      priceDisplay: null,
      listPriceDisplay: null,
      savingsPercentage: null,
      inStock: false,
      isOutOfStock: false,
      url: fallbackUrl,
      fetchedAt: null,
      isLive: false,
      alternatives: [],
    };
  }

  const { item, alternatives } = resolveLiveProductFromBundle(
    prod,
    bundle,
    extraSearches
  );

  if (selectedVariation) {
    return {
      imageUrl:
        selectedVariation.image_url ||
        item?.image_large_url ||
        item?.image_medium_url ||
        null,
      priceDisplay: selectedVariation.price_display || null,
      listPriceDisplay: selectedVariation.list_price_display || null,
      savingsPercentage:
        selectedVariation.savings_percentage &&
        selectedVariation.savings_percentage > 0
          ? selectedVariation.savings_percentage
          : null,
      inStock: Boolean(selectedVariation.in_stock),
      isOutOfStock: Boolean(selectedVariation.is_out_of_stock),
      url: ensureAmazonTag(
        selectedVariation.detail_page_url,
        AMAZON_TAG_ES,
        fallbackUrl
      ),
      fetchedAt: item?.fetched_at || null,
      isLive: true,
      alternatives,
    };
  }

  if (!item) {
    return {
      imageUrl: null,
      priceDisplay: null,
      listPriceDisplay: null,
      savingsPercentage: null,
      inStock: false,
      isOutOfStock: false,
      url: fallbackUrl,
      fetchedAt: null,
      isLive: false,
      alternatives,
    };
  }

  return {
    imageUrl: item.image_large_url || item.image_medium_url || null,
    priceDisplay: item.price_display || null,
    listPriceDisplay: item.list_price_display || null,
    savingsPercentage:
      item.savings_percentage && item.savings_percentage > 0
        ? item.savings_percentage
        : null,
    inStock: Boolean(item.in_stock),
    isOutOfStock: Boolean(item.is_out_of_stock),
    url: ensureAmazonTag(item.detail_page_url, AMAZON_TAG_ES, fallbackUrl),
    fetchedAt: item.fetched_at || null,
    isLive: true,
    alternatives,
  };
}

function LivePriceAndStock({
  live,
  dark = false,
  compact = false,
  onAltClick,
}: {
  live: EffectiveLiveState;
  dark?: boolean;
  compact?: boolean;
  onAltClick?: (alt: AmazonLiveItem) => void;
}) {
  if (!live.isLive) return null;

  if (live.isOutOfStock) {
    return (
      <div
        className={`rounded-xl border px-3 py-2.5 text-xs ${
          dark
            ? "border-amber-400/50 bg-amber-500/15 text-amber-100"
            : "border-amber-300 bg-amber-50 text-amber-950"
        }`}
      >
        <p className="font-extrabold flex items-center gap-1.5">
          <span>⚠️</span>
          <span>Temporalmente sin stock en Amazon.es</span>
        </p>
        {live.alternatives.length > 0 && !compact && (
          <div className="mt-2 space-y-1.5">
            <p
              className={`text-[11px] font-semibold ${
                dark ? "text-amber-200/90" : "text-amber-900"
              }`}
            >
              Alternativas disponibles en stock ahora:
            </p>
            {live.alternatives.slice(0, 2).map((alt) => {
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
                  onClick={() => onAltClick?.(alt)}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] transition ${
                    dark
                      ? "border-white/15 bg-white/10 hover:bg-white/20 text-white"
                      : "border-amber-200 bg-white hover:border-amber-400 text-slate-900"
                  }`}
                >
                  <span className="truncate font-bold">
                    {alt.title || alt.asin}
                  </span>
                  <span className="shrink-0 flex items-center gap-1.5">
                    {alt.price_display && (
                      <span className="font-extrabold text-emerald-500">
                        {alt.price_display}
                      </span>
                    )}
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-600 dark:text-emerald-300">
                      ✓ En stock
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (!live.priceDisplay) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`font-display font-extrabold leading-none ${
          compact ? "text-base" : "text-xl"
        } ${dark ? "text-white" : "text-fxink"}`}
      >
        {live.priceDisplay}
      </span>
      {live.listPriceDisplay && live.listPriceDisplay !== live.priceDisplay && (
        <span
          className={`text-xs line-through ${
            dark ? "text-white/55" : "text-slate-400"
          }`}
        >
          {live.listPriceDisplay}
        </span>
      )}
      {live.savingsPercentage && live.savingsPercentage > 0 && (
        <span className="inline-flex items-center rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-extrabold text-white shadow-xs">
          -{live.savingsPercentage}%
        </span>
      )}
      {live.inStock && (
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
            dark
              ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/35"
              : "bg-emerald-100 text-emerald-800 border border-emerald-200"
          }`}
        >
          ✓ En stock
        </span>
      )}
    </div>
  );
}

function VariationsPicker({
  variations,
  dimensions,
  selectedAsin,
  onSelect,
  dark = false,
}: {
  variations: AmazonVariation[];
  dimensions: string[];
  selectedAsin: string | null;
  onSelect: (asin: string) => void;
  dark?: boolean;
}) {
  if (variations.length <= 1) return null;
  const heading =
    dimensions.length > 0
      ? `Configuraciones (${dimensions.join(" / ")})`
      : "Capacidades / Opciones disponibles en Amazon.es";

  return (
    <div className="mt-3">
      <p
        className={`text-[11px] font-bold mb-1.5 ${
          dark ? "text-sky-200" : "text-slate-600"
        }`}
      >
        {heading}:
      </p>
      <div className="flex flex-wrap gap-1.5">
        {variations.slice(0, 6).map((v) => {
          const active = v.asin === selectedAsin;
          return (
            <button
              key={v.asin}
              type="button"
              onClick={() => onSelect(v.asin)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                active
                  ? dark
                    ? "border-amber-400 bg-amber-400 text-slate-950 shadow-xs"
                    : "border-[#0284c7] bg-[#0284c7] text-white shadow-xs"
                  : dark
                    ? "border-white/20 bg-white/10 text-white/85 hover:border-sky-300"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#0284c7]"
              } ${v.is_out_of_stock ? "opacity-60" : ""}`}
            >
              <span>{v.label}</span>
              {v.price_display && (
                <span
                  className={`ml-1.5 font-extrabold ${
                    active
                      ? dark
                        ? "text-slate-900"
                        : "text-sky-100"
                      : dark
                        ? "text-emerald-300"
                        : "text-emerald-700"
                  }`}
                >
                  {v.price_display}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ViewModeToggle({
  viewMode,
  onChange,
  dark = false,
}: {
  viewMode: "cards" | "table";
  onChange: (mode: "cards" | "table") => void;
  dark?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full p-1 text-[11px] font-bold border ${
        dark
          ? "bg-white/10 border-white/15 text-white/80"
          : "bg-white border-[var(--line)] text-slate-600"
      }`}
    >
      <button
        type="button"
        onClick={() => onChange("cards")}
        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
          viewMode === "cards"
            ? dark
              ? "bg-sky-400 text-slate-950 font-extrabold"
              : "bg-[#0284c7] text-white font-extrabold"
            : dark
              ? "hover:text-white"
              : "hover:text-slate-950"
        }`}
      >
        Tarjetas
      </button>
      <button
        type="button"
        onClick={() => onChange("table")}
        className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
          viewMode === "table"
            ? dark
              ? "bg-sky-400 text-slate-950 font-extrabold"
              : "bg-[#0284c7] text-white font-extrabold"
            : dark
              ? "hover:text-white"
              : "hover:text-slate-950"
        }`}
      >
        Tabla Comparativa
      </button>
    </div>
  );
}

function ComparisonTableView({
  items,
  region,
  shortStore,
  bundle,
  extraSearches,
  dark = false,
  onClickProduct,
}: {
  items: AmazonProductRecommendation[];
  region: AmazonStoreRegion;
  shortStore: string;
  bundle: AmazonBundleResponse | null;
  extraSearches: Record<string, AmazonLiveItem[]>;
  dark?: boolean;
  onClickProduct: (
    prod: AmazonProductRecommendation,
    pos: string,
    targetUrl: string
  ) => void;
}) {
  return (
    <div
      className={`mt-5 overflow-x-auto rounded-2xl border ${
        dark
          ? "border-white/15 bg-white/[0.04]"
          : "border-[var(--line)] bg-white shadow-sm"
      }`}
    >
      <table className="w-full min-w-[640px] border-collapse text-left text-xs">
        <thead>
          <tr
            className={
              dark
                ? "border-b border-white/15 bg-white/[0.06] text-sky-200"
                : "border-b border-slate-200 bg-slate-50 text-slate-600"
            }
          >
            <th className="px-4 py-3 font-extrabold">Producto</th>
            <th className="px-3 py-3 font-extrabold">Arquitectura / Enfoque</th>
            <th className="px-3 py-3 font-extrabold">Métrica Clave</th>
            <th className="px-3 py-3 font-extrabold">
              {region === "ES" ? "Precio & Stock (ES)" : "Disponibilidad"}
            </th>
            <th className="px-4 py-3 text-right font-extrabold">Enlace</th>
          </tr>
        </thead>
        <tbody
          className={
            dark
              ? "divide-y divide-white/10 text-white/90"
              : "divide-y divide-slate-100 text-fxink"
          }
        >
          {items.map((prod, idx) => {
            const live = getEffectiveLiveState(
              prod,
              region,
              bundle,
              extraSearches,
              null
            );
            return (
              <tr
                key={prod.id + idx}
                className={
                  dark ? "hover:bg-white/[0.04]" : "hover:bg-sky-50/40"
                }
              >
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <ProductMediaFrame
                      imageUrl={live.imageUrl}
                      alt={prod.title}
                      categoryType={prod.categoryType}
                      boxClass="h-14 w-14 !p-1.5 !rounded-xl"
                      fallbackSize="sm"
                    />
                    <div className="min-w-0 max-w-[240px]">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          dark
                            ? "bg-amber-400/20 text-amber-300"
                            : "bg-sky-500/15 text-sky-900"
                        }`}
                      >
                        {prod.badge}
                      </span>
                      <p className="mt-1 font-display font-extrabold leading-snug line-clamp-2">
                        {prod.title}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3.5 align-middle">
                  {prod.specs?.architecture || "Selección RadarSemis"}
                </td>
                <td className="px-3 py-3.5 align-middle font-bold">
                  {prod.specs?.keyMetric || prod.features[0]}
                </td>
                <td className="px-3 py-3.5 align-middle">
                  {live.isLive && live.isOutOfStock ? (
                    <span className="inline-flex items-center rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-extrabold text-amber-500">
                      ⚠️ Sin stock
                    </span>
                  ) : live.isLive && live.priceDisplay ? (
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display text-sm font-extrabold">
                          {live.priceDisplay}
                        </span>
                        {live.savingsPercentage && (
                          <span className="rounded-full bg-emerald-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                            -{live.savingsPercentage}%
                          </span>
                        )}
                      </div>
                      {live.listPriceDisplay &&
                        live.listPriceDisplay !== live.priceDisplay && (
                          <p className="text-[10px] line-through opacity-60">
                            {live.listPriceDisplay}
                          </p>
                        )}
                      {live.inStock && (
                        <span className="inline-block text-[10px] font-extrabold text-emerald-500">
                          ✓ En stock
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-[11px] opacity-75">
                      Ver en {shortStore}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-right align-middle">
                  <a
                    href={live.url}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() =>
                      onClickProduct(prod, `table-${idx}`, live.url)
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300 whitespace-nowrap"
                  >
                    <span>Ver en {shortStore}</span>
                    <span aria-hidden>↗</span>
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function AmazonAffiliateBox({
  variant,
  sectionTitle,
  sectionSubtitle,
  products,
  vsCompetitor,
  source = "article",
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResponse | null>(null);
  const [extraSearches, setExtraSearches] = useState<
    Record<string, AmazonLiveItem[]>
  >({});
  const [variations, setVariations] = useState<AmazonVariation[]>([]);
  const [dimensions, setDimensions] = useState<string[]>([]);
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionSync = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom.detail === "US" || custom.detail === "ES") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_SYNC_EVENT, onRegionSync);
    return () => window.removeEventListener(REGION_SYNC_EVENT, onRegionSync);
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

  const list = useMemo(() => products.slice(0, 3), [products]);
  const primaryProduct = list[0];
  const activeProducts = useMemo(() => {
    if (!primaryProduct) return [];
    if (variant === "vs") {
      const rival = vsCompetitor || list[1] || primaryProduct;
      return [primaryProduct, rival];
    }
    if (variant === "inline") return [primaryProduct];
    if (variant === "sidebar") return list.slice(0, 2);
    return list;
  }, [list, primaryProduct, variant, vsCompetitor]);

  const productsKey = activeProducts
    .map((p) => `${p.id}:${p.asinES || p.queryES}`)
    .join("|");

  useEffect(() => {
    if (region !== "ES" || activeProducts.length === 0) {
      setBundle(null);
      setVariations([]);
      setDimensions([]);
      setSelectedVarAsin(null);
      return;
    }

    let cancelled = false;
    const asins: string[] = [];
    const searchQueries: string[] = [];
    for (const p of activeProducts) {
      if (p.asinES) {
        asins.push(p.asinES);
      } else if (p.queryES) {
        searchQueries.push(p.queryES);
      }
    }
    const initialVarAsin = activeProducts[0]?.asinES;

    fetchAmazonBundleES({
      asins,
      search_queries: searchQueries,
      variation_asin: initialVarAsin,
      partner_tag: AMAZON_TAG_ES,
    }).then(async (res) => {
      if (cancelled) return;
      setBundle(res);

      if (res.variations.length > 1) {
        setVariations(res.variations);
        setDimensions(res.dimensions);
        setSelectedVarAsin(res.variations[0]?.asin || null);
      } else if (
        res.live &&
        (variant === "verdict" || variant === "vs" || variant === "showcase")
      ) {
        const primary = activeProducts[0];
        const primaryResolved = primary
          ? resolveLiveProductFromBundle(primary, res).item
          : null;
        if (primaryResolved?.asin && !initialVarAsin) {
          const varRes = await fetchAmazonVariationsES(
            primaryResolved.asin,
            AMAZON_TAG_ES
          );
          if (!cancelled && varRes.variations.length > 1) {
            setVariations(varRes.variations);
            setDimensions(varRes.dimensions);
            setSelectedVarAsin(
              varRes.variations.find((v) => v.asin === primaryResolved.asin)
                ?.asin ||
                varRes.variations[0]?.asin ||
                null
            );
          }
        }
      }

      if (res.live) {
        const oosQueries: string[] = [];
        for (const p of activeProducts) {
          if (p.asinES) {
            const liveItem = res.items[p.asinES.toUpperCase()];
            if (
              liveItem?.is_out_of_stock &&
              p.queryES &&
              !res.searches[p.queryES]
            ) {
              oosQueries.push(p.queryES);
            }
          }
        }
        if (oosQueries.length > 0) {
          const altRes = await fetchAmazonBundleES({
            search_queries: oosQueries,
            partner_tag: AMAZON_TAG_ES,
          });
          if (!cancelled && altRes.live) {
            setExtraSearches((prev) => ({ ...prev, ...altRes.searches }));
          }
        }
      }
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, productsKey, variant]);

  if (!primaryProduct) return null;

  const storeName =
    region === "US" ? "Amazon.com (EE. UU.)" : "Amazon.es (España)";
  const shortStore = region === "US" ? "Amazon.com" : "Amazon.es";
  const activeTag = region === "US" ? AMAZON_TAG_US : AMAZON_TAG_ES;

  const selectedVariation =
    region === "ES" && selectedVarAsin
      ? variations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  const onAmazonClick = (
    prod: AmazonProductRecommendation,
    pos: string,
    targetUrl?: string
  ) => {
    const url = targetUrl || buildAmazonUrl(prod, region);
    trackClick({
      article_slug: `${source}-${variant}-${pos}:${prod.id}`,
      article_title: prod.title,
      category: "amazon",
      target_url: url,
    });
  };

  const onAltItemClick = (alt: AmazonLiveItem, pos: string) => {
    const url = ensureAmazonTag(
      alt.detail_page_url,
      AMAZON_TAG_ES,
      `https://www.amazon.es/dp/${alt.asin}?tag=${AMAZON_TAG_ES}`
    );
    trackClick({
      article_slug: `${source}-${variant}-${pos}-alt:${alt.asin}`,
      article_title: alt.title || alt.asin,
      category: "amazon",
      target_url: url,
    });
  };

  const resolvedLiveList = activeProducts.map((p) =>
    resolveLiveProductFromBundle(p, bundle, extraSearches).item
  );
  const latestFetchedFormatted =
    region === "ES" && bundle?.live
      ? formatAmazonUpdatedAt(getLatestFetchedAt(resolvedLiveList))
      : null;

  const legalFooterText =
    region === "ES" && latestFetchedFormatted
      ? `Precio y disponibilidad en Amazon.es actualizados el ${latestFetchedFormatted}. Los precios pueden variar en el momento de la compra · Afiliado Amazon (${AMAZON_TAG_ES}).`
      : `Disponibilidad y envío en ${storeName} · Afiliado oficial Amazon (${activeTag}).`;

  if (variant === "verdict") {
    const primaryLive = getEffectiveLiveState(
      primaryProduct,
      region,
      bundle,
      extraSearches,
      selectedVariation
    );
    return (
      <section
        aria-label="Selección recomendada en Amazon para traders e inversores"
        className="my-8 rounded-3xl border-2 border-[#0284c7]/40 bg-gradient-to-br from-[#eef6fc] via-white to-[#ecfdf5]/60 p-5 sm:p-7 shadow-[0_20px_50px_-28px_rgba(2,132,199,0.3)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-extrabold text-sky-950">
            {primaryProduct.badge}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {list.length > 1 && (
              <ViewModeToggle viewMode={viewMode} onChange={setViewMode} />
            )}
            <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[var(--line)] px-2.5 py-1 text-[11px] font-bold text-slate-600">
              <span>Tienda:</span>
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                  region === "US"
                    ? "bg-[#0284c7] text-white font-extrabold"
                    : "hover:text-slate-900"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                  region === "ES"
                    ? "bg-[#0284c7] text-white font-extrabold"
                    : "hover:text-slate-900"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
            </div>
          </div>
        </div>

        {viewMode === "table" && list.length > 1 ? (
          <>
            <ComparisonTableView
              items={list}
              region={region}
              shortStore={shortStore}
              bundle={bundle}
              extraSearches={extraSearches}
              onClickProduct={(prod, pos, url) =>
                onAmazonClick(prod, pos, url)
              }
            />
            <p className="mt-3 text-center text-[11px] text-[var(--muted)]">
              {legalFooterText}
            </p>
          </>
        ) : (
          <div className="mt-5 grid items-center gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <div className="flex items-start gap-3.5">
                <ProductMediaFrame
                  imageUrl={primaryLive.imageUrl}
                  alt={primaryProduct.title}
                  categoryType={primaryProduct.categoryType}
                  boxClass="h-24 w-24 sm:h-28 sm:w-28"
                  fallbackSize="md"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-fxink leading-tight">
                    {primaryProduct.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
                    {primaryProduct.subtitle}
                  </p>
                </div>
              </div>

              {region === "ES" && (
                <VariationsPicker
                  variations={variations}
                  dimensions={dimensions}
                  selectedAsin={selectedVarAsin}
                  onSelect={setSelectedVarAsin}
                />
              )}

              <ul className="mt-4 space-y-2 text-sm text-fxink">
                {primaryProduct.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-xs font-extrabold text-emerald-800">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-sm">
              {primaryLive.isLive && (
                <div className="mb-3.5 pb-3 border-b border-slate-100">
                  <LivePriceAndStock
                    live={primaryLive}
                    onAltClick={(alt) => onAltItemClick(alt, "verdict")}
                  />
                </div>
              )}

              {primaryProduct.specs && (
                <dl className="grid grid-cols-1 gap-2 text-xs mb-4">
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      🔬 Arquitectura / Enfoque
                    </dt>
                    <dd className="font-display font-extrabold text-fxblue mt-0.5">
                      {primaryProduct.specs.architecture}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      ⚡ Métrica Clave
                    </dt>
                    <dd className="font-display font-extrabold text-emerald-700 mt-0.5">
                      {primaryProduct.specs.keyMetric}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      🎯 Perfil Recomendado
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.idealProfile}
                    </dd>
                  </div>
                </dl>
              )}
              <a
                href={primaryLive.url}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                onClick={() =>
                  onAmazonClick(primaryProduct, "verdict", primaryLive.url)
                }
                className="btn btn-amber shine w-full text-sm !py-3.5"
              >
                <span>{primaryProduct.ctaLabel}</span>
                <span aria-hidden>↗</span>
              </a>
              <p className="mt-2 text-center text-[11px] text-[var(--muted)]">
                {legalFooterText}
              </p>
            </div>
          </div>
        )}
      </section>
    );
  }

  if (variant === "vs") {
    const contenders = activeProducts;
    return (
      <section
        aria-label="Comparativa directa en Amazon"
        className="my-8 rounded-3xl border-2 border-[#38bdf8]/45 bg-gradient-to-br from-[#061224] via-[#0a1d33] to-[#061c22] p-5 sm:p-7 text-white shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/20 px-3 py-1 text-xs font-extrabold text-[#bae6fd]">
              ⚖️ Comparativa Técnica &amp; Precio en {storeName}
            </span>
            <h2 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold">
              {sectionTitle}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ViewModeToggle viewMode={viewMode} onChange={setViewMode} dark />
            <div className="inline-flex items-center gap-1 rounded-xl bg-white/10 p-1 border border-white/15 text-xs">
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  region === "US"
                    ? "bg-amber-400 text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  region === "ES"
                    ? "bg-amber-400 text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
            </div>
          </div>
        </div>

        {viewMode === "table" ? (
          <ComparisonTableView
            items={contenders}
            region={region}
            shortStore={shortStore}
            bundle={bundle}
            extraSearches={extraSearches}
            dark
            onClickProduct={(prod, pos, url) => onAmazonClick(prod, pos, url)}
          />
        ) : (
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {contenders.map((prod, idx) => {
              const live = getEffectiveLiveState(
                prod,
                region,
                bundle,
                extraSearches,
                idx === 0 ? selectedVariation : null
              );
              return (
                <div
                  key={prod.id + idx}
                  className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-block rounded-full bg-amber-400/20 px-2.5 py-1 text-[11px] font-extrabold text-amber-300">
                        {prod.badge}
                      </span>
                    </div>

                    {live.imageUrl && (
                      <div className="mt-3">
                        <ProductMediaFrame
                          imageUrl={live.imageUrl}
                          alt={prod.title}
                          categoryType={prod.categoryType}
                          boxClass="h-40 w-full"
                          fallbackSize="md"
                        />
                      </div>
                    )}

                    <h3 className="mt-3 font-display text-lg font-extrabold text-white leading-snug">
                      {prod.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                      {prod.subtitle}
                    </p>

                    {live.isLive && (
                      <div className="mt-3">
                        <LivePriceAndStock
                          live={live}
                          dark
                          onAltClick={(alt) => onAltItemClick(alt, `vs-${idx}`)}
                        />
                      </div>
                    )}

                    {idx === 0 && region === "ES" && (
                      <VariationsPicker
                        variations={variations}
                        dimensions={dimensions}
                        selectedAsin={selectedVarAsin}
                        onSelect={setSelectedVarAsin}
                        dark
                      />
                    )}

                    <ul className="mt-3.5 space-y-1.5 text-xs text-white/85">
                      {prod.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-emerald-400 font-extrabold">
                            ✓
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={live.url}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() => onAmazonClick(prod, `vs-${idx}`, live.url)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950 transition hover:from-amber-300 hover:to-amber-400"
                  >
                    <span>
                      {prod.ctaLabel} en {shortStore}
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                </div>
              );
            })}
          </div>
        )}
        <p className="mt-4 text-center text-[11px] text-white/60">
          {legalFooterText}
        </p>
      </section>
    );
  }

  if (variant === "inline") {
    const inlineLive = getEffectiveLiveState(
      primaryProduct,
      region,
      bundle,
      extraSearches,
      null
    );
    return (
      <aside
        aria-label="Recurso recomendado en Amazon"
        className="my-8 rounded-2xl border-2 border-sky-400/60 bg-gradient-to-br from-[#f8fcff] via-[#eef6fc] to-[#ecfdf5]/60 p-5 sm:p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-extrabold text-sky-950 border border-sky-400/40">
            {primaryProduct.badge}
          </span>
          <div className="inline-flex items-center gap-1 rounded-full bg-white/90 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
            <span>Tienda:</span>
            <button
              type="button"
              onClick={() => changeRegion("US")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "US"
                  ? "bg-[#0284c7] text-white font-extrabold"
                  : "hover:text-slate-900"
              }`}
            >
              🇺🇸 US
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => changeRegion("ES")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "ES"
                  ? "bg-[#0284c7] text-white font-extrabold"
                  : "hover:text-slate-900"
              }`}
            >
              🇪🇸 ES
            </button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <ProductMediaFrame
              imageUrl={inlineLive.imageUrl}
              alt={primaryProduct.title}
              categoryType={primaryProduct.categoryType}
              boxClass="h-20 w-20"
              fallbackSize="md"
            />
            <div className="min-w-0">
              <p className="font-display text-lg font-extrabold text-fxink leading-snug">
                {primaryProduct.title}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
                {primaryProduct.subtitle}
              </p>
              {inlineLive.isLive && (
                <div className="mt-2">
                  <LivePriceAndStock
                    live={inlineLive}
                    compact
                    onAltClick={(alt) => onAltItemClick(alt, "inline")}
                  />
                </div>
              )}
            </div>
          </div>
          <div className="sm:shrink-0">
            <a
              href={inlineLive.url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              onClick={() =>
                onAmazonClick(primaryProduct, "inline", inlineLive.url)
              }
              className="btn btn-buy shine !px-5 !py-3 text-xs sm:text-sm"
            >
              <span>{primaryProduct.ctaLabel}</span>
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
        {region === "ES" && latestFetchedFormatted && (
          <p className="mt-2.5 text-[10px] text-[var(--muted)]">
            {legalFooterText}
          </p>
        )}
      </aside>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="rounded-2xl border-2 border-sky-400/60 bg-gradient-to-b from-[#071528] to-[#0b2038] p-5 text-white shadow-lg">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
            ⚡ Selección en {shortStore}
          </span>
          <div className="inline-flex items-center gap-1 text-[10px] font-bold text-white/80 bg-white/10 px-2 py-0.5 rounded-full border border-white/15">
            <button
              type="button"
              onClick={() => changeRegion("US")}
              className={`cursor-pointer ${
                region === "US" ? "text-amber-300 font-extrabold underline" : ""
              }`}
            >
              🇺🇸 US
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => changeRegion("ES")}
              className={`cursor-pointer ${
                region === "ES" ? "text-amber-300 font-extrabold underline" : ""
              }`}
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {list.slice(0, 2).map((prod, idx) => {
            const live = getEffectiveLiveState(
              prod,
              region,
              bundle,
              extraSearches,
              null
            );
            return (
              <div
                key={prod.id + idx}
                className="rounded-xl border border-white/15 bg-white/[0.06] p-3.5"
              >
                <div className="flex items-start gap-2.5">
                  {live.imageUrl && (
                    <ProductMediaFrame
                      imageUrl={live.imageUrl}
                      alt={prod.title}
                      categoryType={prod.categoryType}
                      boxClass="h-14 w-14 !p-1.5 !rounded-xl"
                      fallbackSize="sm"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-amber-300">
                      {prod.badge}
                    </p>
                    <p className="mt-1 font-display text-xs font-extrabold leading-snug text-white">
                      {prod.title}
                    </p>
                  </div>
                </div>
                {live.isLive && (
                  <div className="mt-2">
                    <LivePriceAndStock
                      live={live}
                      dark
                      compact
                      onAltClick={(alt) =>
                        onAltItemClick(alt, `sidebar-${idx}`)
                      }
                    />
                  </div>
                )}
                <a
                  href={live.url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  onClick={() =>
                    onAmazonClick(prod, `sidebar-${idx}`, live.url)
                  }
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
                >
                  <span>Ver en {shortStore}</span>
                  <span>↗</span>
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[10px] text-white/55 leading-tight text-center">
          {region === "ES" && latestFetchedFormatted
            ? `Amazon.es actualizado ${latestFetchedFormatted} (${AMAZON_TAG_ES}).`
            : `Afiliado oficial Amazon (${activeTag}).`}
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Equipamiento y bibliografía recomendada en Amazon"
      className="my-12 rounded-3xl border-2 border-sky-400/60 bg-gradient-to-br from-[#061224] via-[#0b1e35] to-[#061d24] p-6 sm:p-8 text-white shadow-xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/20 px-3 py-1 text-xs font-extrabold text-sky-300">
            ⚡ Selección Oficial RadarSemis.com · Disponible en {storeName}
          </span>
          <h2 className="mt-2.5 font-display text-xl sm:text-2xl font-extrabold text-white">
            {sectionTitle}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/75">
            {sectionSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          <ViewModeToggle viewMode={viewMode} onChange={setViewMode} dark />
          <div className="shrink-0 rounded-xl bg-white/10 p-1.5 border border-white/15 text-xs">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                  region === "US"
                    ? "bg-amber-400 text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                  region === "ES"
                    ? "bg-amber-400 text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
            </div>
          </div>
        </div>
      </div>

      {viewMode === "table" ? (
        <ComparisonTableView
          items={list}
          region={region}
          shortStore={shortStore}
          bundle={bundle}
          extraSearches={extraSearches}
          dark
          onClickProduct={(prod, pos, url) => onAmazonClick(prod, pos, url)}
        />
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {list.map((product, index) => {
            const live = getEffectiveLiveState(
              product,
              region,
              bundle,
              extraSearches,
              index === 0 ? selectedVariation : null
            );
            const isFeatured = index === 0;
            return (
              <div
                key={product.id + index}
                className={`flex flex-col justify-between rounded-2xl p-5 transition ${
                  isFeatured
                    ? "border-2 border-amber-400 bg-gradient-to-b from-sky-500/15 via-white/[0.06] to-white/[0.04] shadow-lg"
                    : "border border-white/15 bg-white/[0.05] hover:border-sky-400/50"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                      isFeatured
                        ? "bg-amber-400 text-slate-950"
                        : "bg-white/10 text-sky-300"
                    }`}
                  >
                    {product.badge}
                  </span>

                  <div className="mt-3.5">
                    {live.imageUrl ? (
                      <ProductMediaFrame
                        imageUrl={live.imageUrl}
                        alt={product.title}
                        categoryType={product.categoryType}
                        boxClass="h-40 w-full"
                        fallbackSize="md"
                      />
                    ) : (
                      <CategoryIcon type={product.categoryType} />
                    )}
                  </div>

                  <h3 className="mt-3.5 font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/75 leading-relaxed">
                    {product.subtitle}
                  </p>

                  {live.isLive && (
                    <div className="mt-3">
                      <LivePriceAndStock
                        live={live}
                        dark
                        onAltClick={(alt) =>
                          onAltItemClick(alt, `showcase-${index}`)
                        }
                      />
                    </div>
                  )}

                  {index === 0 && region === "ES" && (
                    <VariationsPicker
                      variations={variations}
                      dimensions={dimensions}
                      selectedAsin={selectedVarAsin}
                      onSelect={setSelectedVarAsin}
                      dark
                    />
                  )}

                  {product.specs && (
                    <div className="mt-3 rounded-xl bg-black/30 p-2.5 text-[11px] border border-white/10 space-y-1">
                      <div>
                        <span className="text-sky-300 font-bold">
                          Enfoque:{" "}
                        </span>
                        <span className="text-white/90">
                          {product.specs.architecture}
                        </span>
                      </div>
                      <div className="pt-1 border-t border-white/10">
                        <span className="text-emerald-300 font-bold">
                          Métrica:{" "}
                        </span>
                        <span className="text-white/90">
                          {product.specs.keyMetric}
                        </span>
                      </div>
                    </div>
                  )}
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-xs text-white/85">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-0.5 text-emerald-400 font-bold">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={live.url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  onClick={() =>
                    onAmazonClick(product, `showcase-${index}`, live.url)
                  }
                  className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-extrabold transition ${
                    isFeatured
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400 shadow-md"
                      : "bg-white/15 text-white hover:bg-amber-400 hover:text-slate-950"
                  }`}
                >
                  <span>{product.ctaLabel}</span>
                  <span aria-hidden>↗</span>
                </a>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-5 text-center text-[11px] text-white/55">
        {region === "ES" && latestFetchedFormatted
          ? `Precios y disponibilidad en Amazon.es actualizados el ${latestFetchedFormatted}. Los precios pueden variar. En calidad de Afiliado de Amazon (${AMAZON_TAG_ES}), RadarSemis.com obtiene ingresos por compras adscritas sin sobrecoste.`
          : `En calidad de Afiliado de Amazon (${activeTag}), RadarSemis.com obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables sin ningún sobrecoste para ti.`}
      </p>
    </section>
  );
}
