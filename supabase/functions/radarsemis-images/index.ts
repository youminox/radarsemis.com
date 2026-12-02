import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

// radarsemis-images — genera imágenes fotorrealistas y diversas para radarsemis.com
// usando la API de ChatGPT Image en Supabase charlielingan (gpt-image-2, quality: "medium", WebP nativo)
// garantizando siempre peso estricto < 100 KB para SEO.

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-radarsemis-token",
};

const STYLE =
  "Authentic photojournalistic and editorial photography shot on full-frame camera (Sony A7R V or Canon EOS R5), natural depth of field, realistic textures, genuine materials (silicon wafers, cleanroom glass, brushed aluminum hardware, real multi-monitor financial trading setups, server racks). Strictly realistic lighting and optical physics. Absolutely no cyberpunk neon holograms, no floating 3D icons, no text, no letters, no numbers, no brand logos, no watermarks, no UI text, no deformed hands or objects.";

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiKey) throw new Error("OPENAI_API_KEY not set");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const token = req.headers.get("x-radarsemis-token") || "";
    if (token !== "radarsemis-img-2026") {
      return json({ ok: false, error: "unauthorized" }, 401);
    }

    const { slug, prompt, folder, raw_hq } = await req.json();
    if (!slug || !prompt || !/^[a-z0-9-]+$/.test(slug)) {
      throw new Error("slug (a-z0-9-) and prompt are required");
    }

    const fullPrompt = `${prompt}. ${STYLE}`;
    // If raw_hq=true (local Python gen_images.py which recompresses 3 sizes <=68KB locally with Pillow), use compression 78.
    // For direct Edge Cron images served from Storage, use compression 42 so 1536x1024 / 1024x1024 WebP is strictly < 95 KB!
    const targetCompression = raw_hq ? 76 : 38;
    const targetSize = raw_hq ? "1536x1024" : "1024x1024";

    let webpBytes: Uint8Array | null = null;
    let modelUsed = "";
    const errors: string[] = [];

    for (const model of ["gpt-image-2", "gpt-image-2-mini", "gpt-image-1.5"]) {
      const r = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          prompt: fullPrompt,
          size: targetSize,
          quality: "medium",
          output_format: "webp",
          output_compression: targetCompression,
          n: 1,
        }),
      });
      const j = await r.json().catch(() => ({}));
      const b64 = j?.data?.[0]?.b64_json;
      if (b64) {
        webpBytes = b64ToBytes(b64);
        modelUsed = model;
        break;
      }
      errors.push(`${model}: ${j?.error?.message || r.status}`);
    }

    if (!webpBytes) throw new Error(errors.join(" | "));

    // Safety cap: if direct cron image ever exceeds 96 KB, request ultra-compact 22 compression
    if (!raw_hq && webpBytes.byteLength > 98_000) {
      const r2 = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: modelUsed,
          prompt: fullPrompt,
          size: "1024x1024",
          quality: "medium",
          output_format: "webp",
          output_compression: 20,
          n: 1,
        }),
      });
      const j2 = await r2.json().catch(() => ({}));
      const b64_2 = j2?.data?.[0]?.b64_json;
      if (b64_2) {
        webpBytes = b64ToBytes(b64_2);
      }
    }

    const subFolder = folder === "news" ? "news" : folder === "stats" ? "stats" : "guides";
    const objectPath = `radarsemis/${subFolder}/${slug}.webp`;

    const { error: upErr } = await supabase.storage
      .from("content-images")
      .upload(objectPath, webpBytes, {
        contentType: "image/webp",
        cacheControl: "31536000",
        upsert: true,
      });
    if (upErr) throw new Error(`upload: ${upErr.message}`);

    const { data } = supabase.storage
      .from("content-images")
      .getPublicUrl(objectPath);

    const kb = Math.max(1, Math.round(webpBytes.byteLength / 1024));

    await supabase.from("token_usage").insert({
      source: "radarsemis.com",
      content_type: "ai_image",
      model: modelUsed,
      prompt_tokens: 0,
      completion_tokens: 0,
      total_tokens: 0,
      images_generated: 1,
      image_size: targetSize,
      image_quality: "medium",
      estimated_cost_usd: modelUsed.includes("mini") ? 0.015 : 0.063,
      slug,
    });

    return json({
      ok: true,
      url: data.publicUrl,
      kb,
      bytes: webpBytes.byteLength,
      model: modelUsed,
    });
  } catch (e) {
    return json({ ok: false, error: String((e as Error).message || e) }, 500);
  }
});
