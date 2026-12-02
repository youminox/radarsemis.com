import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL = "https://ehwjvuhbimqakvzqbvvg.supabase.co";
export const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVod2p2dWhiaW1xYWt2enFidnZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1MTk0MDEsImV4cCI6MjA4NDA5NTQwMX0.bU9VYNS6MGE-Dx4OrD45t6jb4AAtv3da_DLPFXNLnb4";

export const supabasePublic = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false },
});

export interface LiveNewsItem {
  id: string;
  slug: string;
  post_type: "news" | "weekly_stats";
  slot_batch: string;
  title: string;
  meta_title: string | null;
  meta_description: string | null;
  excerpt: string | null;
  quick_takeaways: string[];
  blocks: Array<{
    type: string;
    text?: string;
    title?: string;
    headers?: string[];
    rows?: string[][];
    items?: string[];
  }>;
  faqs: Array<{ q: string; a: string }>;
  ticker: string | null;
  related_tickers: string[];
  subsector: string | null;
  sentiment: "bullish" | "bearish" | "neutral";
  impact_label: string | null;
  featured_image: string | null;
  image_alt: string | null;
  image_kb: number;
  source_name: string | null;
  source_url: string | null;
  amazon_product_ids: string[];
  read_time: string | null;
  is_featured: boolean;
  published_at: string;
}

export interface MarketStatRow {
  id: string;
  index_code: "DJI" | "IXIC" | "SPX" | "SOX";
  index_name: string;
  period_type: "month" | "month_week" | "week_of_year" | "conditional" | "special_event" | "presidential_cycle";
  period_key: string;
  period_label: string;
  years_analyzed: number;
  positive_count: number;
  negative_count: number;
  win_rate_pct: number;
  avg_return_pct: number;
  median_return_pct: number;
  best_return_pct: number;
  best_year: number;
  worst_return_pct: number;
  worst_year: number;
  bias_summary: string;
  trader_note: string;
  sort_order: number;
}

export async function getRecentSemiconductorNews(limit = 12): Promise<LiveNewsItem[]> {
  try {
    const { data } = await supabasePublic
      .from("radarsemis_news")
      .select("*")
      .eq("status", "published")
      .eq("post_type", "news")
      .order("published_at", { ascending: false })
      .limit(limit);
    return (data as LiveNewsItem[]) || [];
  } catch {
    return [];
  }
}

export async function getWeeklyStatReports(limit = 8): Promise<LiveNewsItem[]> {
  try {
    const { data } = await supabasePublic
      .from("radarsemis_news")
      .select("*")
      .eq("status", "published")
      .eq("post_type", "weekly_stats")
      .order("published_at", { ascending: false })
      .limit(limit);
    return (data as LiveNewsItem[]) || [];
  } catch {
    return [];
  }
}

export async function getLivePostBySlug(
  slug: string,
  postType: "news" | "weekly_stats"
): Promise<LiveNewsItem | null> {
  try {
    const { data } = await supabasePublic
      .from("radarsemis_news")
      .select("*")
      .eq("status", "published")
      .eq("post_type", postType)
      .eq("slug", slug)
      .maybeSingle();
    return (data as LiveNewsItem) || null;
  } catch {
    return null;
  }
}

export async function getAllMarketStats(): Promise<MarketStatRow[]> {
  try {
    const { data } = await supabasePublic
      .from("radarsemis_market_stats")
      .select("*")
      .order("sort_order", { ascending: true });
    return ((data || []) as MarketStatRow[]).map((r) => ({
      ...r,
      win_rate_pct: Number(r.win_rate_pct),
      avg_return_pct: Number(r.avg_return_pct),
      median_return_pct: Number(r.median_return_pct),
      best_return_pct: Number(r.best_return_pct),
      worst_return_pct: Number(r.worst_return_pct),
    }));
  } catch {
    return [];
  }
}
