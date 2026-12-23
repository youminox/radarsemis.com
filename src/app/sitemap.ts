import type { MetadataRoute } from "next";
import { SITE_URL, getAllContent } from "@/lib/content";
import {
  getRecentSemiconductorNews,
  getWeeklyStatReports,
} from "@/lib/supabase";

export const revalidate = 1800;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const articles = getAllContent();
  const [news, weekly] = await Promise.all([
    getRecentSemiconductorNews(200),
    getWeeklyStatReports(60),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "hourly", priority: 1.0 },
    { url: `${SITE_URL}/noticias/`, lastModified: now, changeFrequency: "hourly", priority: 0.95 },
    { url: `${SITE_URL}/estadisticas-mercado/`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${SITE_URL}/sobre-nosotros/`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/politica-editorial/`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/divulgacion-de-afiliados/`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/aviso-legal/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/politica-de-privacidad/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/politica-de-cookies/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/contacto/`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const newsEntries: MetadataRoute.Sitemap = news.map((n) => ({
    url: `${SITE_URL}/noticias/${n.slug}/`,
    lastModified: new Date(n.published_at),
    changeFrequency: "daily",
    priority: 0.85,
  }));

  const weeklyEntries: MetadataRoute.Sitemap = weekly.map((w) => ({
    url: `${SITE_URL}/estadisticas-mercado/${w.slug}/`,
    lastModified: new Date(w.published_at),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}${a.path}`,
    lastModified: new Date(a.dateModified + "T12:00:00Z"),
    changeFrequency: a.isPillar ? "weekly" : "monthly",
    priority: a.isPillar ? 0.9 : 0.78,
  }));

  return [...staticPages, ...newsEntries, ...weeklyEntries, ...articleEntries];
}
