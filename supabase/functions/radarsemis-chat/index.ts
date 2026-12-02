import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-sync-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SITE = "https://radarsemis.com";
const ALLOWED_MODELS = ["gpt-4o-mini", "gpt-4o"];
const AMAZON_TAG_US = "radarsemis.com-20";
const AMAZON_TAG_ES = "radarsemis.com-21";

export interface ArticleRow {
  slug: string;
  title: string;
  category: string;
  category_name: string;
  excerpt: string | null;
  featured_image: string | null;
  read_time: string | null;
  search_text: string | null;
}

export interface ArticleCard {
  slug: string;
  title: string;
  category: string;
  categoryName: string;
  url: string;
  image: string;
  readTime: string;
  excerpt: string;
}

export interface AmazonProductCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlUS: string;
  urlES: string;
}

const AMAZON_PRODUCTS: Record<string, AmazonProductCard> = {
  "chip-war-chris-miller": {
    id: "chip-war-chris-miller",
    badge: "📚 #1 Libro Esencial Semiconductores & Geopolítica",
    title: "Chip War: The Fight for the World's Most Critical Technology — Chris Miller",
    subtitle: "La obra definitiva para inversores sobre cómo TSMC, ASML, NVIDIA e Intel construyeron el poder geopolítico del silicio.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Chip War Chris Miller book")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("La guerra de los chips Chris Miller")}&tag=${AMAZON_TAG_ES}`,
  },
  "stock-traders-almanac": {
    id: "stock-traders-almanac",
    badge: "📊 Biblia de Estacionalidad Bursátil (Dow, S&P 500 y Nasdaq)",
    title: "Stock Trader's Almanac — Jeffrey A. Hirsch (Edición Anual)",
    subtitle: "Estadísticas históricas semanales, mensuales, ciclos presidenciales, semanas OpEx y Rally de Santa Claus en Wall Street.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Stock Traders Almanac Jeffrey Hirsch")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Stock Traders Almanac Jeffrey Hirsch")}&tag=${AMAZON_TAG_ES}`,
  },
  "samsung-odyssey-g9-49-trading": {
    id: "samsung-odyssey-g9-49-trading",
    badge: "🖥️ #1 Monitor Ultrawide 49\" para Traders (Equivale a 2×27\" QHD)",
    title: "Samsung 49\" Odyssey G9 / ViewFinity S9 Ultrawide Dual QHD (5120×1440)",
    subtitle: "Visualiza simultáneamente TradingView, libro de órdenes Level 2, noticias de chips y cadena de opciones sin marcos centrales.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Samsung 49 inch Ultrawide Dual QHD Monitor 5120x1440")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Samsung monitor ultrawide 49 pulgadas 5120x1440")}&tag=${AMAZON_TAG_ES}`,
  },
  "nvidia-rtx-workstation-gpu": {
    id: "nvidia-rtx-workstation-gpu",
    badge: "⚡ GPU NVIDIA GeForce RTX (Arquitectura CUDA & IA Local)",
    title: "Tarjetas Gráficas NVIDIA GeForce RTX Serie 50 / 40 (16GB–32GB GDDR7/GDDR6X)",
    subtitle: "Aceleración tensorial CUDA para ejecutar LLMs locales, backtesting cuantitativo en Python y estaciones multi-pantalla 4K.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("NVIDIA GeForce RTX 5080 RTX 4080 Super 16GB GPU")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("tarjeta grafica NVIDIA GeForce RTX 16GB")}&tag=${AMAZON_TAG_ES}`,
  },
  "amd-ryzen-9-cpu": {
    id: "amd-ryzen-9-cpu",
    badge: "🔬 Procesador Flagship AMD Ryzen 9 (Zen 5 · TSMC 4nm)",
    title: "AMD Ryzen 9 9950X / 9900X / 9800X3D Procesador Desktop Desbloqueado",
    subtitle: "Fabricado en litografía avanzada de TSMC: máximo rendimiento por vatio para compilación cuantitativa, IA y multitarea financiera.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("AMD Ryzen 9 9950X 9800X3D processor")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("procesador AMD Ryzen 9 9950X 9800X3D")}&tag=${AMAZON_TAG_ES}`,
  },
  "crucial-t705-nvme-ssd": {
    id: "crucial-t705-nvme-ssd",
    badge: "💾 SSD NVMe PCIe 5.0 Micron Crucial (14,500 MB/s)",
    title: "Crucial T705 / Samsung 990 PRO 2TB PCIe Gen5 / Gen4 NVMe M.2 SSD",
    subtitle: "NAND Flash de última generación de Micron y Samsung para bases de datos de ticks bursátiles y modelos de IA sin cuellos de botella.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Crucial T705 2TB PCIe Gen5 NVMe M.2 SSD")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Crucial T705 2TB NVMe PCIe 5.0 SSD")}&tag=${AMAZON_TAG_ES}`,
  },
  "beelink-minisforum-trading-minipc": {
    id: "beelink-minisforum-trading-minipc",
    badge: "💼 Mejor Terminal Mini PC Silencioso para 3–4 Monitores 4K",
    title: "Mini PC Workstation AMD Ryzen 9 / Intel Core Ultra (32GB DDR5 + 1TB NVMe)",
    subtitle: "Potencia de escritorio en formato compacto con salidas USB4, HDMI 2.1 y DisplayPort para estaciones de trading profesionales.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Beelink SER8 Minisforum Ryzen 9 32GB DDR5 1TB Mini PC Triple 4K")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Mini PC AMD Ryzen 9 32GB DDR5 1TB")}&tag=${AMAZON_TAG_ES}`,
  },
  "cyberpower-ups-1500va": {
    id: "cyberpower-ups-1500va",
    badge: "🔋 Protección Crítica para Traders: UPS / SAI Onda Sinusoidal Pura",
    title: "CyberPower CP1500PFCLCD / APC 1500VA Sinewave UPS Battery Backup",
    subtitle: "Mantiene tu PC, monitores y router encendidos ante cortes eléctricos para cerrar o gestionar posiciones abiertas sin pérdidas.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("CyberPower CP1500PFCLCD PFC Sinewave UPS 1500VA")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("SAI UPS 1500VA onda sinusoidal pura LCD")}&tag=${AMAZON_TAG_ES}`,
  },
  "elgato-stream-deck-mk2": {
    id: "elgato-stream-deck-mk2",
    badge: "⌨️ Botonera Táctil de Atajos para TradingView & Ejecución",
    title: "Elgato Stream Deck MK.2 (15 Teclas LCD Personalizables para Traders)",
    subtitle: "Cambia temporalidades (1m, 5m, 1D), abre gráficos del SOX/NVDA/QQQ y lanza calculadoras de posición en una pulsación.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Elgato Stream Deck MK.2 15 macro keys")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Elgato Stream Deck MK.2 15 teclas")}&tag=${AMAZON_TAG_ES}`,
  },
  "jetson-orin-nano-kit": {
    id: "jetson-orin-nano-kit",
    badge: "🤖 Kit Oficial NVIDIA Edge AI & Semiconductores",
    title: "NVIDIA Jetson Orin Nano Super Developer Kit (8GB · 67 TOPS Edge AI)",
    subtitle: "Experimenta en casa con la arquitectura de aceleración de IA física y robótica de NVIDIA.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("NVIDIA Jetson Orin Nano Developer Kit")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("NVIDIA Jetson Orin Nano Developer Kit")}&tag=${AMAZON_TAG_ES}`,
  },
};

function calculateCostUsd(
  model: string,
  promptTokens: number,
  completionTokens: number
): number {
  if (model.includes("mini")) {
    return Number(
      (promptTokens * 0.00000015 + completionTokens * 0.0000006).toFixed(6)
    );
  }
  return Number(
    (promptTokens * 0.0000025 + completionTokens * 0.00001).toFixed(6)
  );
}

const norm = (s: string) =>
  (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const STOPWORDS = new Set([
  "como", "cual", "cuales", "que", "quien", "donde", "cuando", "por", "para",
  "con", "sin", "una", "uno", "los", "las", "del", "al", "hola", "quiero",
  "puedo", "recomienda", "mejor", "mejores", "sobre", "mas", "muy", "tiene",
]);

function extractTokens(text: string): string[] {
  return norm(text)
    .split(" ")
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

let catalogCache: {
  at: number;
  rows: ArticleRow[];
  bySlug: Map<string, ArticleRow>;
} | null = null;

async function loadCatalog() {
  if (
    catalogCache &&
    Date.now() - catalogCache.at < 8 * 60 * 1000 &&
    catalogCache.rows.length > 0
  ) {
    return catalogCache;
  }
  const [b1, b2] = await Promise.all([
    supabase
      .from("radarsemis_articles")
      .select("slug, title, category, category_name, excerpt, featured_image, read_time, search_text")
      .eq("active", true)
      .range(0, 999),
    supabase
      .from("radarsemis_articles")
      .select("slug, title, category, category_name, excerpt, featured_image, read_time, search_text")
      .eq("active", true)
      .range(1000, 1999),
  ]);
  const rows: ArticleRow[] = [];
  const bySlug = new Map<string, ArticleRow>();
  for (const data of [b1.data, b2.data]) {
    if (Array.isArray(data)) {
      for (const r of data as ArticleRow[]) {
        if (!bySlug.has(r.slug)) {
          bySlug.set(r.slug, r);
          rows.push(r);
        }
      }
    }
  }
  catalogCache = { at: Date.now(), rows, bySlug };
  return catalogCache;
}

function toArticleCard(r: ArticleRow): ArticleCard {
  const img = r.featured_image || "/img/ambiente/home-hero-semis.webp";
  let url = `${SITE}/${r.category}/${r.slug}/`;
  if (r.category === "noticias") url = `${SITE}/noticias/${r.slug}/`;
  else if (r.category === "estadisticas-mercado") url = `${SITE}/estadisticas-mercado/${r.slug}/`;
  else if (r.slug === r.category) url = `${SITE}/${r.category}/`;

  return {
    slug: r.slug,
    title: r.title,
    category: r.category,
    categoryName: r.category_name,
    url,
    image: img.startsWith("http") ? img : `${SITE}${img}`,
    readTime: r.read_time || "6 min",
    excerpt: (r.excerpt || "").slice(0, 150),
  };
}

function searchArticles(
  rows: ArticleRow[],
  userMessage: string,
  historyText: string,
  limit = 12
): ArticleRow[] {
  const primary = extractTokens(userMessage);
  const context = extractTokens(historyText).filter((t) => !primary.includes(t)).slice(-6);
  if (primary.length === 0 && context.length === 0) return rows.slice(0, limit);

  const scored: Array<{ row: ArticleRow; score: number }> = [];
  for (const row of rows) {
    const titleNorm = norm(row.title);
    const catNorm = norm(row.category_name);
    const bodyNorm = norm(row.search_text || row.excerpt || "");
    let score = 0;
    for (const tok of primary) {
      if (titleNorm.includes(tok)) score += 12;
      if (catNorm.includes(tok)) score += 5;
      if (bodyNorm.includes(tok)) score += 3;
    }
    for (const tok of context) {
      if (titleNorm.includes(tok)) score += 3;
      if (bodyNorm.includes(tok)) score += 1;
    }
    if (score > 0) scored.push({ row, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.row);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const mode = body.mode || (req.method === "GET" ? "config" : "chat");

    // 0. Sync articles catalog endpoint
    if (mode === "sync_articles") {
      const syncKey = req.headers.get("x-sync-key") || "";
      if (syncKey !== "radarsemis-sync-2026") {
        return new Response(JSON.stringify({ error: "unauthorized" }), {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const items = Array.isArray(body.articles) ? body.articles : [];
      if (items.length > 0) {
        const { error } = await supabase
          .from("radarsemis_articles")
          .upsert(items, { onConflict: "slug" });
        if (error) throw error;
        catalogCache = null;
      }
      return new Response(JSON.stringify({ ok: true, upserted: items.length }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: cfgRow } = await supabase
      .from("radarsemis_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const config = cfgRow || {
      is_enabled: true,
      ai_model: "gpt-4o-mini",
      temperature: 0.35,
      max_messages_per_session: 30,
      daily_budget_usd: 5.0,
      welcome_message:
        "¡Hola! 📈🔬 Soy el Analista IA de RadarSemis.com (modelo mini rápido). Pregúntame por acciones y noticias de semiconductores (NVIDIA, TSMC, ASML, AMD, Micron), estadísticas históricas de Dow y Nasdaq, o por el mejor hardware de IA y setups de trading en Amazon.",
      custom_instructions: "",
    };

    if (mode === "config") {
      return new Response(
        JSON.stringify({
          is_enabled: config.is_enabled,
          welcome_message: config.welcome_message,
          ai_model: config.ai_model || "gpt-4o-mini",
          max_messages_per_session: config.max_messages_per_session || 30,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (mode === "track_click") {
      const {
        session_id,
        visitor_id,
        article_slug,
        article_title,
        category,
        target_url,
        page_url,
      } = body;
      if (target_url) {
        await supabase.from("radarsemis_chat_clicks").insert({
          session_id: session_id || null,
          visitor_id: visitor_id || "anon",
          article_slug: article_slug || null,
          article_title: article_title || null,
          category: category || null,
          target_url,
          page_url: page_url || null,
        });
        if (session_id) {
          const { data: sess } = await supabase
            .from("radarsemis_chat_sessions")
            .select("clicks_count, clicked_urls")
            .eq("id", session_id)
            .maybeSingle();
          if (sess) {
            const urls = Array.isArray(sess.clicked_urls) ? sess.clicked_urls : [];
            if (!urls.includes(target_url)) urls.push(target_url);
            await supabase
              .from("radarsemis_chat_sessions")
              .update({
                clicks_count: (sess.clicks_count || 0) + 1,
                clicked_urls: urls,
              })
              .eq("id", session_id);
          }
        }
      }
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!config.is_enabled) {
      return new Response(
        JSON.stringify({
          reply:
            "En este momento el analista virtual está actualizando datos de mercado. Puedes consultar las últimas noticias en [Sala de Noticias de Semiconductores](https://radarsemis.com/noticias/) o las [Estadísticas Históricas Semanales](https://radarsemis.com/estadisticas-mercado/).",
          recommended_articles: [],
          recommended_products: [],
          suggested_options: ["Ver últimas noticias", "Ver estadísticas de la semana"],
          disabled: true,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const userMessage = String(body.message || "").trim();
    if (!userMessage) {
      return new Response(JSON.stringify({ error: "Mensaje vacío" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const visitorId = body.visitor_id || "visitor-" + crypto.randomUUID().slice(0, 8);
    const region = body.region === "ES" ? "ES" : "US";
    const pageUrl = body.page_url || `${SITE}/`;
    const userAgent = body.user_agent || req.headers.get("user-agent") || "";
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    let sessionId: string | null = body.session_id || null;

    // Daily budget check
    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);
    const { data: todaySess } = await supabase
      .from("radarsemis_chat_sessions")
      .select("estimated_cost_usd")
      .gte("last_message_at", startOfDay.toISOString());
    const spentToday = (todaySess || []).reduce(
      (acc: number, r: { estimated_cost_usd?: number }) =>
        acc + Number(r.estimated_cost_usd || 0),
      0
    );

    if (spentToday >= Number(config.daily_budget_usd || 5)) {
      return new Response(
        JSON.stringify({
          reply:
            "Hemos alcanzado el cupo diario de consultas automáticas. Te invitamos a revisar directamente nuestras [Últimas Noticias de Semiconductores](https://radarsemis.com/noticias/) y nuestras guías destacadas.",
          recommended_articles: [],
          recommended_products: [
            AMAZON_PRODUCTS["chip-war-chris-miller"],
            AMAZON_PRODUCTS["stock-traders-almanac"],
          ],
          suggested_options: [],
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Load or create session
    let existingSession: Record<string, unknown> | null = null;
    if (sessionId) {
      const { data: s } = await supabase
        .from("radarsemis_chat_sessions")
        .select("*")
        .eq("id", sessionId)
        .maybeSingle();
      existingSession = s;
    }

    const activeModel = ALLOWED_MODELS.includes(config.ai_model)
      ? config.ai_model
      : "gpt-4o-mini";

    if (!existingSession) {
      const { data: created } = await supabase
        .from("radarsemis_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          user_agent: userAgent,
          first_user_message: userMessage.slice(0, 250),
          last_user_message: userMessage.slice(0, 250),
          messages_count: 1,
          model_used: activeModel,
        })
        .select("*")
        .single();
      if (created) {
        existingSession = created;
        sessionId = String(created.id);
      }
    }

    if (sessionId) {
      await supabase.from("radarsemis_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
      });
    }

    // Load RAG context: Evergreen Articles + Latest News + Market Seasonality Stats
    const [cat, recentNewsRes, keyStatsRes] = await Promise.all([
      loadCatalog(),
      supabase
        .from("radarsemis_news")
        .select("slug, post_type, title, excerpt, ticker, sentiment, impact_label, featured_image, read_time, published_at")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(8),
      supabase
        .from("radarsemis_market_stats")
        .select("index_code, index_name, period_label, years_analyzed, positive_count, negative_count, win_rate_pct, avg_return_pct, bias_summary")
        .in("period_key", ["11", "12", "01", "M12_W1", "M12_W2", "dec_after_pos_nov", "santa_rally", "midterm"]),
    ]);

    const historyText = history.map((h: { content?: string }) => h.content || "").join(" ");
    const matchedGuides = searchArticles(cat.rows, userMessage, historyText, 10);

    const recentNewsCards: ArticleRow[] = (recentNewsRes.data || []).map((n: Record<string, unknown>) => ({
      slug: String(n.slug),
      title: `[${n.ticker || "CHIPS"}] ${n.title}`,
      category: n.post_type === "weekly_stats" ? "estadisticas-mercado" : "noticias",
      category_name: n.post_type === "weekly_stats" ? "Estadística Semanal" : "Noticias en Vivo",
      excerpt: String(n.excerpt || ""),
      featured_image: n.featured_image ? String(n.featured_image) : null,
      read_time: String(n.read_time || "5 min"),
      search_text: `${n.ticker} ${n.title} ${n.excerpt}`,
    }));

    const combinedBySlug = new Map<string, ArticleRow>(cat.bySlug);
    for (const rn of recentNewsCards) combinedBySlug.set(rn.slug, rn);

    const guidesContext = matchedGuides
      .map(
        (g) =>
          `- SLUG: "${g.slug}" | TÍTULO: "${g.title}" | URL: ${SITE}/${g.category}/${g.slug}/ | RESUMEN: ${(g.excerpt || "").slice(0, 130)}`
      )
      .join("\n");

    const newsContext = recentNewsCards
      .map(
        (n) =>
          `- SLUG: "${n.slug}" | TIPO: ${n.category_name} | TÍTULO: "${n.title}" | URL: ${SITE}/${n.category}/${n.slug}/ | RESUMEN: ${(n.excerpt || "").slice(0, 130)}`
      )
      .join("\n");

    const statsContext = (keyStatsRes.data || [])
      .map(
        (s: Record<string, unknown>) =>
          `- ${s.index_name} (${s.period_label}, ${s.years_analyzed} años): +${s.positive_count} positivos vs -${s.negative_count} negativos (${s.win_rate_pct}% acierto, media ${s.avg_return_pct}%)`
      )
      .join("\n");

    const activeTag = region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US;
    const storeDomain = region === "ES" ? "amazon.es" : "amazon.com";
    const amazonContext = Object.values(AMAZON_PRODUCTS)
      .map((p) => {
        const u = region === "ES" ? p.urlES : p.urlUS;
        return `- PRODUCT_ID: "${p.id}" | ${p.title} | ${p.subtitle} | URL: ${u}`;
      })
      .join("\n");

    const systemPrompt = `Eres el Analista Cuantitativo y Especialista en Semiconductores IA de RadarSemis.com (${SITE}).
Ayudas a traders, inversores bursátiles y entusiastas del hardware a:
1) Entender acciones, ETFs, cadena de suministro y últimas noticias de empresas de semiconductores (NVIDIA, TSMC, ASML, Broadcom, AMD, Micron, Qualcomm, ARM, Intel, Applied Materials, Lam Research, KLA, SOXX, SMH).
2) Consultar estadísticas históricas verificadas multi-década del Dow Jones, Nasdaq, S&P 500 e índice de Semiconductores SOX (cierres positivos vs negativos por semana y mes).
3) Encontrar los mejores libros de chips/bolsa, GPUs de IA, procesadores, SSDs NVMe y equipamiento multi-monitor/UPS para traders en Amazon (${storeDomain}, tag oficial ${activeTag}).

REGLAS OBLIGATORIAS:
1. Sé directo, riguroso, útil y enfocado a traders/inversores. Aclara brevemente cuando corresponda que el análisis es informativo/estadístico y no constituye asesoramiento financiero personalizado.
2. Enlaza artículos o noticias reales de RadarSemis.com usando sus URLs exactas del listado de abajo, y recomienda de 1 a 2 productos relevantes de Amazon cuando aporte valor (libros, monitores de trading, GPUs, CPUs, SSDs, UPS o Mini PCs).
3. Región detectada del usuario: ${region} (${storeDomain}, tag=${activeTag}). Nunca inventes enlaces externos fuera de ${SITE} y ${storeDomain}.
4. Página actual del visitante: ${pageUrl}.
${config.custom_instructions ? "5. INSTRUCCIÓN DEL ADMINISTRADOR: " + config.custom_instructions : ""}

ÚLTIMAS NOTICIAS Y ANÁLISIS SEMANAL PUBLICADOS EN RADARSEMIS.COM:
${newsContext || "Sin noticias recientes aún."}

ESTADÍSTICAS HISTÓRICAS VERIFICADAS (DOW, NASDAQ, S&P 500, SOX):
${statsContext}

GUÍAS ESPECIALIZADAS DE RADARSEMIS.COM RELACIONADAS:
${guidesContext || "Explora https://radarsemis.com/"}

CATÁLOGO DE PRODUCTOS AMAZON RECOMENDADOS (${storeDomain}):
${amazonContext}

FORMATO DE SALIDA (JSON ESTRICTO):
Responde ÚNICAMENTE con un objeto JSON válido con estas llaves:
{
  "reply": "Respuesta clara en español (máximo 3 párrafos breves o viñetas accionables, incluyendo enlaces Markdown relevantes a RadarSemis.com o Amazon)",
  "recommended_article_slugs": ["slug-1", "slug-2"],
  "recommended_product_ids": ["chip-war-chris-miller", "samsung-odyssey-g9-49-trading"],
  "suggested_options": ["Pregunta sugerida 1", "Pregunta sugerida 2", "Pregunta sugerida 3"]
}`;

    const chatMessages: Array<{ role: string; content: string }> = [
      { role: "system", content: systemPrompt },
    ];
    for (const h of history) {
      if (h && (h.role === "user" || h.role === "assistant") && typeof h.content === "string") {
        chatMessages.push({ role: h.role, content: h.content.slice(0, 1000) });
      }
    }
    chatMessages.push({ role: "user", content: userMessage });

    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: activeModel,
        messages: chatMessages,
        temperature: Number(config.temperature) || 0.35,
        max_tokens: 850,
        response_format: { type: "json_object" },
      }),
    });

    if (!openaiRes.ok) {
      throw new Error("OpenAI HTTP " + openaiRes.status);
    }

    const openaiData = await openaiRes.json();
    const raw = openaiData?.choices?.[0]?.message?.content || "{}";
    let parsed: Record<string, unknown> = {};
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = { reply: raw };
    }

    const usage = openaiData?.usage || {};
    const pTok = Number(usage.prompt_tokens || 0);
    const cTok = Number(usage.completion_tokens || 0);
    const tTok = Number(usage.total_tokens || pTok + cTok);
    const cost = calculateCostUsd(activeModel, pTok, cTok);

    const artSlugs = Array.isArray(parsed.recommended_article_slugs)
      ? parsed.recommended_article_slugs.map(String).slice(0, 3)
      : [];
    const recommendedArticles = artSlugs
      .map((s) => combinedBySlug.get(s))
      .filter(Boolean)
      .map((r) => toArticleCard(r!));

    const prodIds = Array.isArray(parsed.recommended_product_ids)
      ? parsed.recommended_product_ids.map(String).slice(0, 2)
      : [];
    const recommendedProducts = prodIds
      .map((id) => AMAZON_PRODUCTS[id])
      .filter(Boolean);

    const suggestedOptions = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options.map(String).slice(0, 3)
      : [];

    const replyText =
      String(parsed.reply || "").trim() ||
      "Puedes revisar las últimas novedades del sector en [Noticias de Semiconductores](https://radarsemis.com/noticias/).";

    if (sessionId) {
      await supabase.from("radarsemis_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: replyText,
        recommended_articles: recommendedArticles,
        recommended_products: recommendedProducts,
        suggested_options: suggestedOptions,
        model: activeModel,
        prompt_tokens: pTok,
        completion_tokens: cTok,
        total_tokens: tTok,
        cost_usd: cost,
      });

      const prevArticles = Array.isArray(existingSession?.recommended_articles)
        ? (existingSession!.recommended_articles as string[])
        : [];
      const mergedArticles = Array.from(new Set([...prevArticles, ...artSlugs]));

      await supabase
        .from("radarsemis_chat_sessions")
        .update({
          last_user_message: userMessage.slice(0, 250),
          messages_count: Number(existingSession?.messages_count || 1) + 2,
          recommended_articles: mergedArticles,
          prompt_tokens: Number(existingSession?.prompt_tokens || 0) + pTok,
          completion_tokens: Number(existingSession?.completion_tokens || 0) + cTok,
          total_tokens: Number(existingSession?.total_tokens || 0) + tTok,
          estimated_cost_usd: Number(
            (Number(existingSession?.estimated_cost_usd || 0) + cost).toFixed(6)
          ),
          model_used: activeModel,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    await supabase.from("token_usage").insert({
      source: "radarsemis.com",
      content_type: "chat",
      model: activeModel,
      prompt_tokens: pTok,
      completion_tokens: cTok,
      total_tokens: tTok,
      estimated_cost_usd: cost,
    });

    return new Response(
      JSON.stringify({
        session_id: sessionId,
        reply: replyText,
        recommended_articles: recommendedArticles,
        recommended_products: recommendedProducts,
        suggested_options: suggestedOptions,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: String((err as Error).message || err),
        reply:
          "Hubo una breve interrupción al consultar el motor de análisis. Explora mientras tanto la [Portada de RadarSemis.com](https://radarsemis.com/).",
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
