import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

/**
 * radarsemis-cron — Motor automático y controlable desde charlielingan.com Admin:
 * 1) Noticias Diarias de Semiconductores para Traders (3 temprano + 3 en la tarde = 6/día)
 * 2) Análisis Estadístico Semanal (Dow Jones, Nasdaq, S&P 500 y SOX en las últimas décadas)
 * 3) Disparo manual desde el Dashboard Admin (1 noticia, lote completo o estadística semanal)
 */

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SERPAPI_KEY = Deno.env.get("SERPAPI_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SEARCH_POOLS = [
  "NVIDIA NVDA semiconductor stock earnings AI chips",
  "TSMC Taiwan Semiconductor foundry 2nm CoWoS news",
  "ASML EUV lithography semiconductor orders stock",
  "AMD Broadcom AVGO AI data center chips stock",
  "Micron MU SK Hynix HBM3e DRAM memory stock",
  "Intel INTC Qualcomm QCOM ARM semiconductor news",
  "Applied Materials AMAT Lam Research LRCX KLA wafer equipment",
  "Texas Instruments Analog Devices ON Semi automotive chips",
  "Marvell MRVL Synopsys Cadence EDA custom silicon",
  "PHLX Semiconductor SOX SMH SOXX ETF Wall Street",
];

// 5-Axis Anti-Similarity Photographic Combinatorial Pool
const LENSES = [
  "35mm documentary photojournalism lens at eye level",
  "85mm f/2.0 editorial shallow depth-of-field portrait lens",
  "24mm wide architectural industrial perspective",
  "100mm f/2.8 macro industrial hardware close-up lens",
  "50mm f/1.8 natural reportage perspective",
  "high-angle three-quarter studio bench perspective",
];
const LIGHTINGS = [
  "crisp morning sunlight streaming through financial office blinds",
  "authentic amber and neutral white ISO-5 cleanroom illumination",
  "overcast natural European daylight through glass facade",
  "warm evening desk lamp beside dual financial monitors at twilight",
  "clean 5000K engineering laboratory overhead lighting",
  "golden-hour industrial campus exterior lighting",
];
const SURFACES = [
  "brushed anodized aluminum and spotless white laboratory quartz",
  "dark American walnut trading desk with matte black steel monitor arms",
  "specular 300mm silicon wafer reflections inside a polycarbonate FOUP carrier",
  "liquid-cooled enterprise server rack manifold with braided tubing",
  "slate conference table with printed quarterly financial tables and espresso cup",
  "anti-static ESD electronics test bench with oscilloscope probes",
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 78);
}

async function uniqueNewsSlug(base: string): Promise<string> {
  let candidate = base;
  for (let i = 2; i < 40; i++) {
    const { data } = await supabase
      .from("radarsemis_news")
      .select("id")
      .eq("slug", candidate)
      .maybeSingle();
    if (!data) return candidate;
    candidate = `${base}-${i}`;
  }
  return `${base}-${Date.now().toString(36)}`;
}

async function fetchFreshSemiconductorStory(
  slotOffset: number,
  coveredUrls: Set<string>,
  coveredTickersToday: Set<string>
): Promise<{ title: string; source: string; link: string; snippet: string } | null> {
  const now = new Date();
  const baseIdx =
    (now.getUTCDate() * 3 + now.getUTCHours() + slotOffset * 2) %
    SEARCH_POOLS.length;

  for (let attempt = 0; attempt < 3; attempt++) {
    const q = SEARCH_POOLS[(baseIdx + attempt) % SEARCH_POOLS.length];

    // 1. Primary: SerpAPI Google News
    if (SERPAPI_KEY) {
      try {
        const u = `https://serpapi.com/search.json?engine=google_news&q=${encodeURIComponent(
          q
        )}&gl=us&hl=en&num=10&api_key=${SERPAPI_KEY}`;
        const r = await fetch(u);
        const d = await r.json();
        const items = Array.isArray(d.news_results) ? d.news_results : [];
        for (const it of items) {
          const link = String(it.link || "");
          const title = String(it.title || "");
          if (!link || !title || coveredUrls.has(link)) continue;
          const upper = title.toUpperCase();
          const alreadyHeavy = [...coveredTickersToday].some(
            (tk) => tk && tk !== "SOX" && upper.includes(tk)
          );
          if (alreadyHeavy && attempt < 2) continue;
          return {
            title,
            source: String(it.source?.name || "Market Desk"),
            link,
            snippet: String(it.snippet || title),
          };
        }
      } catch (e) {
        console.error("SerpAPI error:", e);
      }
    }

    // 2. Fallback: Google News RSS (public XML feed)
    try {
      const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(
        q + " when:2d"
      )}&hl=en-US&gl=US&ceid=US:en`;
      const r = await fetch(rssUrl);
      const xml = await r.text();
      const itemBlocks = xml.split("<item>").slice(1, 12);
      for (const blk of itemBlocks) {
        const tMatch = blk.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/);
        const lMatch = blk.match(/<link>(.*?)<\/link>/);
        const sMatch = blk.match(/<source[^>]*>(.*?)<\/source>/);
        const rawTitle = (tMatch?.[1] || tMatch?.[2] || "")
          .replace(/&amp;/g, "&")
          .replace(/&quot;/g, '"')
          .trim();
        const link = (lMatch?.[1] || "").trim();
        const source = (sMatch?.[1] || "Financial Wire").trim();
        if (!rawTitle || !link || coveredUrls.has(link)) continue;
        return {
          title: rawTitle,
          source,
          link,
          snippet: rawTitle,
        };
      }
    } catch (e) {
      console.error("RSS fallback error:", e);
    }
  }
  return null;
}

async function generateCompressedImage(
  slug: string,
  prompt: string,
  folder: "news" | "stats",
  maxKb: number
): Promise<{ url: string | null; kb: number }> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/radarsemis-images`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-radarsemis-token": "radarsemis-img-2026",
      },
      body: JSON.stringify({ slug, prompt, folder, max_kb: maxKb }),
    });
    const data = await res.json();
    if (data?.ok && data?.url) {
      return { url: String(data.url), kb: Number(data.kb || 65) };
    }
    console.error("radarsemis-images error:", data);
  } catch (e) {
    console.error("Image call exception:", e);
  }
  return { url: null, kb: 0 };
}

async function pingGoogleIndexing(urls: string[]) {
  if (!urls.length) return;
  try {
    await fetch(`${SUPABASE_URL}/functions/v1/google-indexing`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ urls, action: "URL_UPDATED" }),
    });
  } catch (e) {
    console.error("google-indexing error:", e);
  }
}

async function runSingleNews(
  slotBatch: "morning" | "afternoon" | "manual",
  slotOffset: number,
  cfg: Record<string, unknown>
) {
  const t0 = Date.now();
  const runType =
    slotBatch === "manual"
      ? "manual_news"
      : slotBatch === "morning"
      ? "morning_news"
      : "afternoon_news";

  // Check recent 48h news to avoid duplicates
  const since48h = new Date(Date.now() - 48 * 3600 * 1000).toISOString();
  const startTodayLima = new Date(Date.now() - 5 * 3600 * 1000);
  startTodayLima.setUTCHours(0, 0, 0, 0);
  const startTodayUtc = new Date(startTodayLima.getTime() + 5 * 3600 * 1000).toISOString();

  const { data: recentRows } = await supabase
    .from("radarsemis_news")
    .select("source_url, ticker, slot_batch, published_at")
    .eq("post_type", "news")
    .gte("published_at", since48h);

  const coveredUrls = new Set<string>();
  const coveredTickersToday = new Set<string>();
  let batchCountToday = 0;

  for (const r of recentRows || []) {
    if (r.source_url) coveredUrls.add(String(r.source_url));
    if (r.published_at && String(r.published_at) >= startTodayUtc) {
      if (r.ticker) coveredTickersToday.add(String(r.ticker));
      if (r.slot_batch === slotBatch) batchCountToday++;
    }
  }

  // Enforce configured daily target count for automatic runs
  if (slotBatch !== "manual") {
    const target =
      slotBatch === "morning"
        ? Number(cfg.morning_target_count ?? 3)
        : Number(cfg.afternoon_target_count ?? 3);
    if (batchCountToday >= target) {
      await supabase.from("radarsemis_cron_logs").insert({
        run_type: runType,
        status: "skipped",
        duration_ms: Date.now() - t0,
        details: `Cupo de lote ${slotBatch} ya completado hoy (${batchCountToday}/${target}).`,
      });
      return { status: "skipped", reason: "target_reached" };
    }
  }

  const story = await fetchFreshSemiconductorStory(
    slotOffset,
    coveredUrls,
    coveredTickersToday
  );
  if (!story) {
    await supabase.from("radarsemis_cron_logs").insert({
      run_type: runType,
      status: "skipped",
      duration_ms: Date.now() - t0,
      details: "No se encontraron titulares frescos no cubiertos en las últimas 48h.",
    });
    return { status: "skipped", reason: "no_fresh_story" };
  }

  const hashSeed = Date.now() + slotOffset * 17;
  const lens = LENSES[hashSeed % LENSES.length];
  const light = LIGHTINGS[(hashSeed >> 2) % LIGHTINGS.length];
  const surface = SURFACES[(hashSeed >> 4) % SURFACES.length];

  const aiModel = String(cfg.ai_model || "gpt-4o-mini");
  const todayIso = new Date().toISOString().slice(0, 10);

  const prompt = `Eres el Editor Jefe de Mercados y Semiconductores de RadarSemis.com, un diario financiero especializado para traders e inversores bursátiles.
Redacta un artículo periodístico de análisis bursátil en español neutro basado rigurosamente en esta noticia reciente del sector de semiconductores:

Titular original: "${story.title}"
Fuente: "${story.source}"
Extracto: "${story.snippet}"
Fecha actual: ${todayIso}
Tickers prioritarios de nuestro radar: ${cfg.focus_tickers || "NVDA, TSM, ASML, AVGO, AMD, MU, QCOM, ARM, AMAT, LRCX, KLAC, INTC"}
${cfg.custom_editorial_prompt ? "Instrucción editorial extra: " + cfg.custom_editorial_prompt : ""}

Devuelve ÚNICAMENTE un JSON válido con esta estructura exacta:
{
  "title": "Titular periodístico potente para inversores en español (54-74 caracteres, incluye nombre de empresa)",
  "meta_title": "Meta title SEO atractivo (máximo 60 caracteres)",
  "meta_description": "Meta description orientada a CTR para traders e inversores (135-155 caracteres)",
  "excerpt": "Resumen ejecutivo directo de 2 frases explicando qué ocurrió y por qué importa para la acción.",
  "ticker": "Ticker bursátil principal en mayúsculas (ej. NVDA, TSM, ASML, AMD, AVGO, MU, INTC, QCOM, ARM, AMAT, SOX)",
  "related_tickers": ["TICKER2", "TICKER3"],
  "subsector": "Uno de: IA & GPUs | Foundry & Nodos | Litografía EUV | Memoria HBM & DRAM | Equipos WFE | Diseño & ASICs | ETFs & Ciclo",
  "sentiment": "bullish o bearish o neutral",
  "impact_label": "Etiqueta corta (ej. Catalizador Alcista en Data Center, Presión en Márgenes, Expansión de CapEx EUV, Riesgo Regulatorio)",
  "quick_takeaways": [
    "Clave rápida 1 para el trader (cifra o hecho central)",
    "Clave rápida 2 (impacto en ingresos, márgenes o múltiplos)",
    "Clave rápida 3 (efecto dominó en clientes, proveedores o índice SOX)"
  ],
  "blocks": [
    { "type": "h2", "text": "Qué ha anunciado exactamente la compañía y contexto del movimiento" },
    { "type": "p", "text": "Párrafo analítico detallado..." },
    { "type": "p", "text": "Segundo párrafo de contexto sectorial..." },
    { "type": "callout", "title": "Lectura rápida de mesa de trading", "text": "Síntesis accionable sobre cómo suele descontar Wall Street este tipo de catalizador." },
    { "type": "h2", "text": "Impacto en la cadena de suministro de semiconductores y competidores" },
    { "type": "p", "text": "Análisis de segundo orden sobre proveedores (TSMC, ASML, memoria HBM, WFE) y rivales..." },
    { "type": "table", "headers": [" Actor / Ticker ", " Exposición al Catalizador ", " Lectura para el Inversor "], "rows": [["...", "...", "..."], ["...", "...", "..."], ["...", "...", "..."]] },
    { "type": "h2", "text": "Factores clave a vigilar en las próximas sesiones bursátiles" },
    { "type": "ul", "items": ["Factor 1...", "Factor 2...", "Factor 3..."] }
  ],
  "faqs": [
    { "q": "¿Cómo afecta esta noticia a los inversores de la acción?", "a": "Respuesta clara y objetiva..." },
    { "q": "¿Qué otros valores o ETFs de semiconductores pueden moverse por contagio?", "a": "Respuesta clara..." }
  ],
  "amazon_product_ids": ["chip-war-chris-miller", "samsung-odyssey-g9-49-trading"],
  "image_subject": "Specific realistic physical scene in English (22-32 words) directly depicting the concrete subject of this news WITHOUT any logos or text",
  "image_alt": "Descripción alt SEO realista en español de la fotografía (90-125 caracteres)"
}

IDs válidos para amazon_product_ids (elige los 2 más afines): "chip-war-chris-miller", "stock-traders-almanac", "samsung-odyssey-g9-49-trading", "nvidia-rtx-workstation-gpu", "amd-ryzen-9-cpu", "crucial-t705-nvme-ssd", "beelink-minisforum-trading-minipc", "cyberpower-ups-1500va", "elgato-stream-deck-mk2", "jetson-orin-nano-kit".`;

  const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: aiModel,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.55,
      response_format: { type: "json_object" },
    }),
  });

  if (!aiRes.ok) {
    throw new Error("OpenAI chat failed: " + aiRes.status);
  }
  const aiJson = await aiRes.json();
  const parsed = JSON.parse(aiJson.choices[0].message.content);
  const usage = aiJson.usage || {};
  const textCost =
    (Number(usage.prompt_tokens || 0) * 0.15 +
      Number(usage.completion_tokens || 0) * 0.6) /
    1_000_000;

  const slug = await uniqueNewsSlug(slugify(parsed.title || story.title));
  const diversePrompt = `${parsed.image_subject || "Cleanroom semiconductor wafer inspection and institutional stock market workstation"}. Shot with ${lens}, ${light}, featuring ${surface}`;

  const imgResult = await generateCompressedImage(
    slug,
    diversePrompt,
    "news",
    Number(cfg.max_image_kb || 85)
  );

  const totalCost = Number((textCost + (imgResult.url ? 0.063 : 0)).toFixed(5));

  const { data: inserted, error: insErr } = await supabase
    .from("radarsemis_news")
    .insert({
      slug,
      post_type: "news",
      slot_batch: slotBatch,
      title: parsed.title,
      meta_title: parsed.meta_title || parsed.title,
      meta_description: parsed.meta_description || parsed.excerpt,
      excerpt: parsed.excerpt,
      quick_takeaways: parsed.quick_takeaways || [],
      blocks: parsed.blocks || [],
      faqs: parsed.faqs || [],
      ticker: String(parsed.ticker || "SOX").toUpperCase(),
      related_tickers: parsed.related_tickers || [],
      subsector: parsed.subsector || "Semiconductores",
      sentiment: ["bullish", "bearish", "neutral"].includes(parsed.sentiment)
        ? parsed.sentiment
        : "neutral",
      impact_label: parsed.impact_label || "Catalizador Sectorial",
      featured_image: imgResult.url,
      image_alt: parsed.image_alt || parsed.title,
      image_prompt: diversePrompt,
      image_kb: imgResult.kb,
      source_name: story.source,
      source_url: story.link,
      amazon_product_ids: parsed.amazon_product_ids || [
        "chip-war-chris-miller",
        "samsung-odyssey-g9-49-trading",
      ],
      read_time: "5 min",
      is_featured: slotOffset === 0,
      status: "published",
      published_at: new Date().toISOString(),
    })
    .select("id, slug, title, ticker")
    .single();

  if (insErr) throw insErr;

  await supabase.from("token_usage").insert({
    source: "radarsemis.com",
    content_type: "news_cron",
    model: aiModel,
    prompt_tokens: usage.prompt_tokens || 0,
    completion_tokens: usage.completion_tokens || 0,
    total_tokens: usage.total_tokens || 0,
    estimated_cost_usd: textCost,
    slug,
  });

  const stampField =
    slotBatch === "morning"
      ? { last_morning_run_at: new Date().toISOString() }
      : slotBatch === "afternoon"
      ? { last_afternoon_run_at: new Date().toISOString() }
      : {};
  if (Object.keys(stampField).length > 0) {
    await supabase
      .from("radarsemis_cron_config")
      .update({ ...stampField, updated_at: new Date().toISOString() })
      .eq("id", "default");
  }

  await supabase.from("radarsemis_cron_logs").insert({
    run_type: runType,
    status: "success",
    news_id: inserted.id,
    slug: inserted.slug,
    title: inserted.title,
    ticker: inserted.ticker,
    image_kb: imgResult.kb,
    cost_usd: totalCost,
    duration_ms: Date.now() - t0,
    details: `Publicada desde fuente ${story.source} (${imgResult.kb} KB WebP).`,
  });

  await pingGoogleIndexing([`https://radarsemis.com/noticias/${slug}/`]);

  return {
    status: "success",
    slug,
    title: inserted.title,
    ticker: inserted.ticker,
    image_kb: imgResult.kb,
  };
}

async function runWeeklyStatsReport(
  isManual: boolean,
  cfg: Record<string, unknown>
) {
  const t0 = Date.now();
  const runType = isManual ? "manual_weekly" : "weekly_stats";

  // Target upcoming trading week (if Sunday evening, add 24h so we analyze the new week!)
  const targetDate = new Date(Date.now() + 24 * 3600 * 1000);
  const month = targetDate.getUTCMonth() + 1;
  const prevMonth = month === 1 ? 12 : month - 1;
  const nextMonth = month === 12 ? 1 : month + 1;
  const dayOfMonth = targetDate.getUTCDate();
  const weekOfMonth = Math.min(4, Math.ceil(dayOfMonth / 7));
  const mwKey = `M${String(month).padStart(2, "0")}_W${weekOfMonth}`;
  const mKey = String(month).padStart(2, "0");
  const pmKey = String(prevMonth).padStart(2, "0");
  const nmKey = String(nextMonth).padStart(2, "0");

  const { data: stats } = await supabase
    .from("radarsemis_market_stats")
    .select("*")
    .in("period_key", [
      mwKey,
      mKey,
      pmKey,
      nmKey,
      "dec_after_pos_nov",
      "jan_after_pos_dec",
      "santa_rally",
      "opex_monthly",
    ]);

  const statsSummary = (stats || [])
    .map(
      (s: Record<string, unknown>) =>
        `${s.index_name} | ${s.period_label} (${s.years_analyzed} años): ${s.positive_count} veces POSITIVO vs ${s.negative_count} veces NEGATIVO (Win Rate ${s.win_rate_pct}%, retorno medio ${s.avg_return_pct}%, mejor ${s.best_return_pct}% en ${s.best_year}, peor ${s.worst_return_pct}% en ${s.worst_year})`
    )
    .join("\n");

  const monthNames: Record<number, string> = {
    1: "Enero", 2: "Febrero", 3: "Marzo", 4: "Abril", 5: "Mayo", 6: "Junio",
    7: "Julio", 8: "Agosto", 9: "Septiembre", 10: "Octubre", 11: "Noviembre", 12: "Diciembre",
  };
  const periodLabel = `${weekOfMonth}.ª Semana de ${monthNames[month]} ${targetDate.getUTCFullYear()}`;
  const aiModel = String(cfg.ai_model || "gpt-4o-mini");

  const prompt = `Eres el Director de Estadística Cuantitativa de RadarSemis.com.
Escribe el Informe Estadístico Semanal de Estacionalidad Bursátil para "${periodLabel}", enfocado en traders e inversores del Dow Jones, Nasdaq, S&P 500 e Índice de Semiconductores (SOX).

USA EXCLUSIVAMENTE ESTAS CIFRAS HISTÓRICAS REALES VERIFICADAS EN NUESTRA BASE DE DATOS (no inventes números distintos):
${statsSummary}

Devuelve ÚNICAMENTE un JSON válido con esta estructura:
{
  "title": "Estadística histórica para ${periodLabel}: ¿Cuántas veces cerraron en positivo o negativo Dow Jones, Nasdaq y Semiconductores?",
  "meta_title": "${periodLabel}: Estadística Dow, Nasdaq y Chips",
  "meta_description": "Análisis estadístico multi-década de ${periodLabel} y comparativa ${monthNames[prevMonth]} vs ${monthNames[month]} en Dow Jones, Nasdaq y SOX.",
  "excerpt": "Radiografía cuantitativa de las últimas décadas para ${periodLabel}: cierres positivos vs negativos en Dow Jones, Nasdaq y Semiconductores (SOX).",
  "impact_label": "Estacionalidad Cuantitativa · ${periodLabel}",
  "sentiment": "bullish o bearish o neutral según el Win Rate predominante",
  "quick_takeaways": [
    "Dato exacto de ${weekOfMonth}.ª Semana de ${monthNames[month]} en Nasdaq (50 años) y Dow Jones (34 años)",
    "Dato exacto del sector Semiconductores SOX (31 años) en esta misma semana",
    "Comparativa mensual histórica: ${monthNames[prevMonth]} vs ${monthNames[month]} y probabilidad condicional"
  ],
  "blocks": [
    { "type": "h2", "text": "Qué ocurrió históricamente en la ${weekOfMonth}.ª semana de ${monthNames[month]} en las últimas décadas" },
    { "type": "p", "text": "Explicación detallada citando exactamente cuántas veces fue positivo y cuántas negativo en Dow Jones, Nasdaq, S&P 500 y SOX..." },
    { "type": "table", "headers": ["Índice Bursátil", "Años Analizados", "Veces Positivo", "Veces Negativo", "% Acierto (Win Rate)", "Retorno Medio"], "rows": [["Nasdaq", "...", "...", "...", "...", "..."], ["Dow Jones", "...", "...", "...", "...", "..."], ["S&P 500", "...", "...", "...", "...", "..."], ["Semiconductores (SOX)", "...", "...", "...", "...", "..."]] },
    { "type": "h2", "text": "Transición mensual en décadas: de ${monthNames[prevMonth]} a ${monthNames[month]} y proyección hacia ${monthNames[nextMonth]}" },
    { "type": "p", "text": "Comparación estadística completa entre el mes previo, el mes en curso y las probabilidades condicionales..." },
    { "type": "callout", "title": "Cómo usan los traders cuantitativos esta estadística", "text": "Recordatorio práctico sobre gestión de riesgo: la estacionalidad mide viento de cola o de cara histórico, no una garantía absoluta, y debe combinarse con acción del precio y catalizadores de semiconductores." },
    { "type": "h2", "text": "Implicaciones tácticas para acciones y ETFs de semiconductores (SOXX, SMH, NVDA, TSM, ASML)" },
    { "type": "ul", "items": ["Implicación 1...", "Implicación 2...", "Implicación 3..."] }
  ],
  "faqs": [
    { "q": "¿Cuántas veces fue positiva la ${weekOfMonth}.ª semana de ${monthNames[month]} en el Nasdaq y Dow Jones?", "a": "Respuesta con las cifras exactas..." },
    { "q": "¿Cómo suele comportarse el índice de semiconductores SOX en ${monthNames[month]}?", "a": "Respuesta con las cifras exactas..." }
  ],
  "image_subject": "Quantitative financial analyst desk in Manhattan at dawn showing clean multi-decade seasonal bar charts on wide monitors beside a classic leather-bound stock market almanac and espresso cup, realistic editorial photography",
  "image_alt": "Escritorio de análisis cuantitativo con estadísticas históricas de Dow Jones, Nasdaq y semiconductores"
}`;

  const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: aiModel,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      response_format: { type: "json_object" },
    }),
  });
  if (!aiRes.ok) throw new Error("OpenAI weekly stats failed: " + aiRes.status);

  const aiJson = await aiRes.json();
  const parsed = JSON.parse(aiJson.choices[0].message.content);
  const slug = await uniqueNewsSlug(
    slugify(
      `estadistica-${weekOfMonth}-semana-${monthNames[month]}-${targetDate.getUTCFullYear()}-dow-nasdaq-semiconductores`
    )
  );

  const imgResult = await generateCompressedImage(
    slug,
    parsed.image_subject,
    "stats",
    Number(cfg.max_image_kb || 85)
  );

  const { data: inserted, error: insErr } = await supabase
    .from("radarsemis_news")
    .insert({
      slug,
      post_type: "weekly_stats",
      slot_batch: "weekly",
      title: parsed.title,
      meta_title: parsed.meta_title,
      meta_description: parsed.meta_description,
      excerpt: parsed.excerpt,
      quick_takeaways: parsed.quick_takeaways || [],
      blocks: parsed.blocks || [],
      faqs: parsed.faqs || [],
      ticker: "SOX",
      related_tickers: ["QQQ", "DIA", "SPY", "SMH"],
      subsector: "Estadística & Estacionalidad",
      sentiment: ["bullish", "bearish", "neutral"].includes(parsed.sentiment)
        ? parsed.sentiment
        : "bullish",
      impact_label: parsed.impact_label,
      featured_image: imgResult.url,
      image_alt: parsed.image_alt || parsed.title,
      image_prompt: parsed.image_subject,
      image_kb: imgResult.kb,
      source_name: "Laboratorio Cuantitativo RadarSemis (50 Años)",
      source_url: "https://radarsemis.com/estadisticas-mercado/",
      amazon_product_ids: ["stock-traders-almanac", "chip-war-chris-miller"],
      read_time: "6 min",
      is_featured: true,
      status: "published",
      published_at: new Date().toISOString(),
    })
    .select("id, slug, title")
    .single();

  if (insErr) throw insErr;

  await supabase
    .from("radarsemis_cron_config")
    .update({
      last_weekly_run_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", "default");

  await supabase.from("radarsemis_cron_logs").insert({
    run_type: runType,
    status: "success",
    news_id: inserted.id,
    slug: inserted.slug,
    title: inserted.title,
    ticker: "SOX",
    image_kb: imgResult.kb,
    cost_usd: imgResult.url ? 0.064 : 0.001,
    duration_ms: Date.now() - t0,
    details: `Informe semanal ${periodLabel} publicado (${imgResult.kb} KB WebP).`,
  });

  await pingGoogleIndexing([
    `https://radarsemis.com/estadisticas-mercado/${slug}/`,
  ]);

  return { status: "success", slug, title: inserted.title, image_kb: imgResult.kb };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });

  try {
    const body = await req.json().catch(() => ({}));
    const mode = String(body.mode || "morning_news");
    const slotOffset = Number(body.slot || 0);

    const { data: cfgRow } = await supabase
      .from("radarsemis_cron_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const cfg = cfgRow || {
      news_cron_enabled: true,
      weekly_stats_enabled: true,
      morning_target_count: 3,
      afternoon_target_count: 3,
      ai_model: "gpt-4o-mini",
      max_image_kb: 85,
    };

    if (mode === "morning_news") {
      if (!cfg.news_cron_enabled) {
        return new Response(
          JSON.stringify({ ok: true, skipped: "news_cron_disabled_in_admin" }),
          { headers: { ...cors, "Content-Type": "application/json" } }
        );
      }
      const res = await runSingleNews("morning", slotOffset, cfg);
      return new Response(JSON.stringify({ ok: true, result: res }), {
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    if (mode === "afternoon_news") {
      if (!cfg.news_cron_enabled) {
        return new Response(
          JSON.stringify({ ok: true, skipped: "news_cron_disabled_in_admin" }),
          { headers: { ...cors, "Content-Type": "application/json" } }
        );
      }
      const res = await runSingleNews("afternoon", slotOffset, cfg);
      return new Response(JSON.stringify({ ok: true, result: res }), {
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    if (mode === "weekly_stats") {
      if (!cfg.weekly_stats_enabled) {
        return new Response(
          JSON.stringify({ ok: true, skipped: "weekly_stats_disabled_in_admin" }),
          { headers: { ...cors, "Content-Type": "application/json" } }
        );
      }
      const res = await runWeeklyStatsReport(false, cfg);
      return new Response(JSON.stringify({ ok: true, result: res }), {
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    if (mode === "manual_news") {
      const res = await runSingleNews("manual", slotOffset, cfg);
      return new Response(JSON.stringify({ ok: true, result: res }), {
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    if (mode === "manual_weekly") {
      const res = await runWeeklyStatsReport(true, cfg);
      return new Response(JSON.stringify({ ok: true, result: res }), {
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: false, error: "unknown_mode" }), {
      status: 400,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  } catch (e) {
    const msg = String((e as Error).message || e);
    await supabase.from("radarsemis_cron_logs").insert({
      run_type: "error",
      status: "error",
      details: msg.slice(0, 500),
    });
    return new Response(JSON.stringify({ ok: false, error: msg }), {
      status: 500,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }
});
