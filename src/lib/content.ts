import fs from "node:fs";
import path from "node:path";
import categories from "@/data/categories.json";

export const SITE_URL = "https://radarsemis.com";
export const SITE_NAME = "RadarSemis.com";
export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Perú";
export const LEGAL_EMAIL = "info@charlielingan.com";
export const LEGAL_LINE =
  "Titular del sitio web: CARLOS EDEN LINGAN BORJA, domiciliado en Lima, Perú · Correo electrónico: info@charlielingan.com";

export const FINANCIAL_DISCLAIMER =
  "la información publicada en RadarSemis.com tiene carácter exclusivamente periodístico, educativo y estadístico; no constituye asesoramiento financiero personalizado, recomendación de inversión ni oferta de compraventa de valores. Las marcas comerciales y tickers mencionados (NVIDIA, TSMC, ASML, AMD, Broadcom, Micron, Intel, Qualcomm, ARM, Amazon, entre otros) pertenecen a sus respectivos propietarios";

export const PUBLISHED = "2026-12-01";
export const VERIFIED_LABEL = "01/12/2026";
export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/radarsemis-chat";

export type Block =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | {
      type: "callout";
      variant?: "etiqueta" | "fabricante" | "aviso" | "tip";
      title?: string;
      text: string;
    }
  | { type: "steps"; items: { name: string; text: string }[] }
  | { type: "cta"; text: string };

export type Article = {
  slug: string;
  pillar: string;
  path: string;
  isPillar: boolean;
  isTransactional?: boolean;
  primaryKeyword: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  quickAnswer: string;
  readingMinutes: number;
  image: { prompt: string; alt: string };
  blocks: Block[];
  faqs: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  related: string[];
  datePublished: string;
  dateModified: string;
  imageUrl: string | null;
};

export type Category = (typeof categories)[number];

const DIR = path.join(process.cwd(), "src/content/articles");
const KEYWORD_MAP_FILE = path.join(process.cwd(), "src/data/keyword_map.json");
const PUBLIC = path.join(process.cwd(), "public");
let cache: Article[] | null = null;
let byPathCache: Map<string, Article> | null = null;
let byPillarSlugCache: Map<string, Article> | null = null;

function isValidArticle(a: Partial<Article>): a is Article {
  return Boolean(
    a && a.slug && a.pillar && a.path && a.title && Array.isArray(a.blocks)
  );
}

const PILLAR_SCENE_POOLS: Record<string, string[]> = {
  "empresas-semiconductores": [
    "cat-empresas-semiconductores",
    "scene-empresas-2",
    "scene-empresas-3",
    "scene-empresas-4",
    "home-wafer-cleanroom",
  ],
  "comparativas-acciones-chips": [
    "cat-comparativas-acciones-chips",
    "scene-comparativas-2",
    "scene-comparativas-3",
    "scene-comparativas-4",
    "home-trading-desk",
  ],
  "etfs-e-indices-semiconductores": [
    "cat-etfs-e-indices-semiconductores",
    "scene-etfs-2",
    "scene-etfs-3",
    "scene-etfs-4",
    "home-wall-street-floor",
  ],
  "cadena-de-suministro-y-fabricacion": [
    "cat-cadena-de-suministro-y-fabricacion",
    "scene-fabricacion-2",
    "scene-fabricacion-3",
    "scene-fabricacion-4",
    "home-euv-lithography",
  ],
  "analisis-fundamental-y-ciclos-chips": [
    "cat-analisis-fundamental-y-ciclos-chips",
    "scene-fundamental-2",
    "scene-fundamental-3",
    "scene-fundamental-4",
    "home-sec-filings",
  ],
  "trading-y-estacionalidad-bursatil": [
    "cat-trading-y-estacionalidad-bursatil",
    "scene-estacionalidad-2",
    "scene-estacionalidad-3",
    "scene-estacionalidad-4",
    "home-quant-almanac",
  ],
  "tarjetas-graficas-ia-y-workstations": [
    "cat-tarjetas-graficas-ia-y-workstations",
    "scene-gpus-2",
    "scene-gpus-3",
    "scene-gpus-4",
    "home-ai-server-rack",
  ],
  "procesadores-cpus-y-mini-pcs": [
    "cat-procesadores-cpus-y-mini-pcs",
    "scene-cpus-2",
    "scene-cpus-3",
    "scene-cpus-4",
    "home-minipc-workstation",
  ],
  "memorias-hbm-ddr5-y-almacenamiento-nvme": [
    "cat-memorias-hbm-ddr5-y-almacenamiento-nvme",
    "scene-memorias-2",
    "scene-memorias-3",
    "scene-memorias-4",
    "home-hbm-interposer",
  ],
  "monitores-y-setup-para-traders": [
    "cat-monitores-y-setup-para-traders",
    "scene-monitores-2",
    "scene-monitores-3",
    "scene-monitores-4",
    "home-trading-desk",
  ],
  "kits-fpga-edge-ai-y-laboratorio": [
    "cat-kits-fpga-edge-ai-y-laboratorio",
    "scene-fpga-2",
    "scene-fpga-3",
    "scene-fpga-4",
    "home-fpga-lab",
  ],
  "libros-semiconductores-bolsa-y-quant": [
    "cat-libros-semiconductores-bolsa-y-quant",
    "scene-libros-2",
    "scene-libros-3",
    "scene-libros-4",
    "home-quant-almanac",
  ],
};

function hashSlug(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function resolveArticleImage(a: Article): string {
  const imgArt = path.join(PUBLIC, "img/articulos", `${a.slug}.webp`);
  if (fs.existsSync(imgArt)) {
    return `/img/articulos/${a.slug}.webp`;
  }
  const pool = PILLAR_SCENE_POOLS[a.pillar] || [`cat-${a.pillar}`];
  const existingPool = pool.filter((name) =>
    fs.existsSync(path.join(PUBLIC, "img/ambiente", `${name}.webp`))
  );
  if (existingPool.length > 0) {
    const picked = a.isPillar
      ? existingPool[0]
      : existingPool[hashSlug(a.slug) % existingPool.length];
    return `/img/ambiente/${picked}.webp`;
  }
  return `/img/ambiente/og-default.webp`;
}

export function getAllContent(): Article[] {
  if (cache) return cache;
  let order: string[] = [];
  if (fs.existsSync(KEYWORD_MAP_FILE)) {
    try {
      const km = JSON.parse(fs.readFileSync(KEYWORD_MAP_FILE, "utf8"));
      if (Array.isArray(km)) {
        order = km.map((k: { path: string }) => k.path);
      }
    } catch {
      order = [];
    }
  }
  const files = fs.existsSync(DIR)
    ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json") && !f.includes(" "))
    : [];
  const list: Article[] = [];
  const seen = new Set<string>();
  for (const f of files) {
    try {
      const a = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
      if (!isValidArticle(a) || seen.has(a.path)) continue;
      seen.add(a.path);
      const imageUrl = resolveArticleImage(a);
      list.push({
        ...a,
        isPillar: Boolean(a.isPillar),
        isTransactional: Boolean(a.isTransactional),
        image:
          a.image && a.image.alt ? a.image : { prompt: "", alt: a.title },
        faqs: Array.isArray(a.faqs) ? a.faqs : [],
        related: Array.isArray(a.related) ? a.related : [],
        quickAnswer: a.quickAnswer || a.excerpt || "",
        excerpt: a.excerpt || a.metaDescription || "",
        seoTitle: a.seoTitle || a.title,
        metaDescription: a.metaDescription || a.excerpt || "",
        datePublished: a.datePublished || PUBLISHED,
        dateModified: a.dateModified || PUBLISHED,
        imageUrl,
      });
    } catch {
      // ignore invalid json
    }
  }
  const orderMap = new Map<string, number>(order.map((p, i) => [p, i]));
  list.sort((x, y) => {
    const ix = orderMap.get(x.path) ?? -1;
    const iy = orderMap.get(y.path) ?? -1;
    if (ix === -1 && iy === -1) return x.path.localeCompare(y.path);
    if (ix === -1) return 1;
    if (iy === -1) return -1;
    return ix - iy;
  });
  cache = list;
  byPathCache = new Map(list.map((a) => [a.path, a]));
  byPillarSlugCache = new Map(
    list.filter((a) => !a.isPillar).map((a) => [`${a.pillar}::${a.slug}`, a])
  );
  return list;
}

export const getCategories = (): Category[] => categories;
export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
export const getPillar = (slug: string) =>
  getAllContent().find((a) => a.isPillar && a.pillar === slug);
export const getArticle = (pillar: string, slug: string) => {
  if (!byPillarSlugCache) getAllContent();
  return byPillarSlugCache!.get(`${pillar}::${slug}`);
};
export const getArticlesIn = (pillar: string) =>
  getAllContent().filter((a) => !a.isPillar && a.pillar === pillar);
export const getByPath = (p: string) => {
  if (!byPathCache) getAllContent();
  return byPathCache!.get(p);
};

export function safeHref(p: string): string {
  if (getByPath(p)) return p;
  const pillar = p.split("/").filter(Boolean)[0];
  if (pillar && getCategory(pillar)) return `/${pillar}/`;
  return "/";
}

export function ambient(
  name: string,
  fallback = "/img/ambiente/home-hero-semis.webp"
): string {
  const rel = `/img/ambiente/${name}.webp`;
  return fs.existsSync(path.join(PUBLIC, rel)) ? rel : fallback;
}

export const OG_DEFAULT = () =>
  ambient("og-default", "/img/ambiente/home-hero-semis.webp");

export function absolute(url: string) {
  return url.startsWith("http") ? url : `${SITE_URL}${url}`;
}

export const organizationLd = {
  "@type": "NewsMediaOrganization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.svg`,
  founder: { "@id": `${SITE_URL}/#carlos` },
  email: LEGAL_EMAIL,
  description:
    "Diario financiero de semiconductores, análisis estadístico histórico de Dow Jones, Nasdaq y SOX, y guías de hardware de IA y setups de trading en Amazon.",
};

export const personLd = {
  "@type": "Person",
  "@id": `${SITE_URL}/#carlos`,
  name: "Carlos Eden Lingan Borja",
  alternateName: "Charlie Lingan",
  email: LEGAL_EMAIL,
  jobTitle: "Fundador & Director Editorial de RadarSemis.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressCountry: "PE",
  },
  url: `${SITE_URL}/carlos-eden-lingan-borja/`,
};
