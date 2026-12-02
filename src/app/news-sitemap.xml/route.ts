import { SITE_NAME, SITE_URL } from "@/lib/content";
import { getRecentSemiconductorNews } from "@/lib/supabase";

export const revalidate = 300;

function escXml(s: string) {
  return (s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const news = await getRecentSemiconductorNews(100);
  const urls = news
    .map(
      (n) => `  <url>
    <loc>${SITE_URL}/noticias/${escXml(n.slug)}/</loc>
    <news:news>
      <news:publication>
        <news:name>${escXml(SITE_NAME)}</news:name>
        <news:language>es</news:language>
      </news:publication>
      <news:publication_date>${new Date(n.published_at).toISOString()}</news:publication_date>
      <news:title>${escXml(n.title)}</news:title>
    </news:news>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
