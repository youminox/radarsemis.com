import { AMAZON_TAG_ES, type AmazonProductRecommendation } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const CACHE_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  search_queries?: string[];
  variation_asin?: string;
  partner_tag?: string;
}

export interface AmazonBundleResponse {
  ok: boolean;
  live: boolean;
  country: "ES";
  partner_tag: string;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonVariation[];
}

export interface AmazonVariationsResponse {
  ok: boolean;
  live: boolean;
  asin: string;
  dimensions: string[];
  variations: AmazonVariation[];
}

const bundleCache = new Map<
  string,
  { expiresAt: number; data: AmazonBundleResponse }
>();
const inFlightBundles = new Map<string, Promise<AmazonBundleResponse>>();

const variationsCache = new Map<
  string,
  { expiresAt: number; data: AmazonVariationsResponse }
>();
const inFlightVariations = new Map<string, Promise<AmazonVariationsResponse>>();

function emptyBundle(partnerTag: string, reason?: string): AmazonBundleResponse {
  return {
    ok: false,
    live: false,
    country: "ES",
    partner_tag: partnerTag,
    reason,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };
}

function normalizeAsins(asins?: string[]): string[] {
  if (!Array.isArray(asins)) return [];
  const unique = new Set<string>();
  for (const raw of asins) {
    const clean = String(raw || "").trim().toUpperCase();
    if (ASIN_RE.test(clean)) unique.add(clean);
  }
  return Array.from(unique).sort().slice(0, 10);
}

function normalizeQueries(queries?: string[]): string[] {
  if (!Array.isArray(queries)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of queries) {
    const clean = String(raw || "").trim();
    const key = clean.toLowerCase();
    if (clean && !seen.has(key)) {
      seen.add(key);
      out.push(clean);
    }
    if (out.length >= 6) break;
  }
  return out;
}

export async function fetchAmazonBundleES(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const partnerTag = (req.partner_tag || AMAZON_TAG_ES).trim() || AMAZON_TAG_ES;
  const asins = normalizeAsins(req.asins);
  const searchQueries = normalizeQueries(req.search_queries);
  const rawVar = String(req.variation_asin || "").trim().toUpperCase();
  const variationAsin = ASIN_RE.test(rawVar) ? rawVar : "";

  if (asins.length === 0 && searchQueries.length === 0 && !variationAsin) {
    return emptyBundle(partnerTag, "empty_request");
  }

  const keyQueries = [...searchQueries].map((q) => q.toLowerCase()).sort();
  const cacheKey = JSON.stringify({
    t: partnerTag,
    a: asins,
    q: keyQueries,
    v: variationAsin,
  });

  const now = Date.now();
  const cached = bundleCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const pending = inFlightBundles.get(cacheKey);
  if (pending) {
    return pending;
  }

  const promise = (async (): Promise<AmazonBundleResponse> => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: partnerTag,
          asins,
          search_queries: searchQueries,
          variation_asin: variationAsin || undefined,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        return emptyBundle(partnerTag, `http_${res.status}`);
      }

      const json = (await res.json().catch(() => null)) as Partial<AmazonBundleResponse> | null;
      if (!json || typeof json !== "object") {
        return emptyBundle(partnerTag, "invalid_json");
      }

      const normalized: AmazonBundleResponse = {
        ok: Boolean(json.ok),
        live: Boolean(json.live),
        country: "ES",
        partner_tag: String(json.partner_tag || partnerTag),
        reason: json.reason,
        items:
          json.items && typeof json.items === "object" ? json.items : {},
        searches:
          json.searches && typeof json.searches === "object"
            ? json.searches
            : {},
        dimensions: Array.isArray(json.dimensions) ? json.dimensions : [],
        variations: Array.isArray(json.variations) ? json.variations : [],
      };

      bundleCache.set(cacheKey, {
        expiresAt: Date.now() + (normalized.live ? CACHE_TTL_MS : 60_000),
        data: normalized,
      });
      return normalized;
    } catch {
      return emptyBundle(partnerTag, "network_error");
    } finally {
      inFlightBundles.delete(cacheKey);
    }
  })();

  inFlightBundles.set(cacheKey, promise);
  return promise;
}

export async function fetchAmazonVariationsES(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonVariationsResponse> {
  const cleanAsin = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(cleanAsin)) {
    return {
      ok: false,
      live: false,
      asin: cleanAsin,
      dimensions: [],
      variations: [],
    };
  }

  const cacheKey = `${partnerTag}:${cleanAsin}`;
  const now = Date.now();
  const cached = variationsCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const pending = inFlightVariations.get(cacheKey);
  if (pending) {
    return pending;
  }

  const promise = (async (): Promise<AmazonVariationsResponse> => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: partnerTag,
          variation_asin: cleanAsin,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        return {
          ok: false,
          live: false,
          asin: cleanAsin,
          dimensions: [],
          variations: [],
        };
      }

      const json = (await res.json().catch(() => null)) as Partial<AmazonVariationsResponse> | null;
      const result: AmazonVariationsResponse = {
        ok: Boolean(json?.ok),
        live: Boolean(json?.live),
        asin: cleanAsin,
        dimensions: Array.isArray(json?.dimensions) ? json.dimensions : [],
        variations: Array.isArray(json?.variations) ? json.variations : [],
      };

      variationsCache.set(cacheKey, {
        expiresAt: Date.now() + (result.live ? CACHE_TTL_MS : 60_000),
        data: result,
      });
      return result;
    } catch {
      return {
        ok: false,
        live: false,
        asin: cleanAsin,
        dimensions: [],
        variations: [],
      };
    } finally {
      inFlightVariations.delete(cacheKey);
    }
  })();

  inFlightVariations.set(cacheKey, promise);
  return promise;
}

export function ensureAmazonTag(
  url: string | null | undefined,
  tag: string,
  fallbackUrl: string
): string {
  if (!url) return fallbackUrl;
  try {
    const parsed = new URL(url);
    if (/amazon\.(es|com)$/i.test(parsed.hostname)) {
      parsed.searchParams.set("tag", tag);
      return parsed.toString();
    }
    return fallbackUrl;
  } catch {
    return fallbackUrl;
  }
}

export function resolveLiveProductFromBundle(
  product: AmazonProductRecommendation,
  bundle: AmazonBundleResponse | null,
  extraSearches?: Record<string, AmazonLiveItem[]>
): {
  item: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
} {
  if (!bundle || !bundle.live) {
    return { item: null, alternatives: [] };
  }

  let item: AmazonLiveItem | null = null;
  if (product.asinES) {
    item = bundle.items[product.asinES.toUpperCase()] || null;
  }

  const searchPool =
    bundle.searches[product.queryES] ||
    (extraSearches ? extraSearches[product.queryES] : undefined) ||
    [];

  if (!item && searchPool.length > 0) {
    item = searchPool[0] || null;
  }

  const alternatives = searchPool.filter(
    (alt) =>
      alt &&
      alt.asin &&
      alt.asin !== item?.asin &&
      alt.in_stock &&
      !alt.is_out_of_stock
  );

  return { item, alternatives: alternatives.slice(0, 3) };
}

export function formatAmazonUpdatedAt(iso?: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return null;
  }
}

export function getLatestFetchedAt(
  items: Array<AmazonLiveItem | null | undefined>
): string | null {
  let latestMs = 0;
  let latestIso: string | null = null;
  for (const item of items) {
    if (!item?.fetched_at) continue;
    const ms = new Date(item.fetched_at).getTime();
    if (!Number.isNaN(ms) && ms > latestMs) {
      latestMs = ms;
      latestIso = item.fetched_at;
    }
  }
  return latestIso;
}
