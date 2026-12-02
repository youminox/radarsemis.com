#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Utilidades comunes y validación de esquema para la generación de los 1,000 artículos SEO
de RadarSemis.com con Gemini Carbon.
"""
import hashlib
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
KMAP_PATH = ROOT / "src/data/keyword_map.json"
ART_DIR = ROOT / "src/content/articles"

LENSES = [
    "35mm documentary photojournalism lens at eye level",
    "50mm f/1.8 natural editorial studio perspective",
    "85mm f/2.0 crisp shallow depth-of-field close-up",
    "24mm wide architectural industrial composition",
    "100mm f/2.8 precision hardware macro view",
    "elevated three-quarter workspace perspective",
]

LIGHTINGS = [
    "natural morning daylight through large studio windows",
    "authentic amber and cool-white ISO Class 1 cleanroom illumination",
    "warm tungsten desk lamp paired with balanced monitor glow at dusk",
    "soft diffused overcast European industrial daylight",
    "crisp 5000K R&D laboratory overhead illumination",
    "late afternoon golden hour architectural sunlight",
]

SURFACES = [
    "anodized brushed aluminum and clean laboratory quartz",
    "dark American walnut trading desk with matte steel monitor arms",
    "anti-static ESD silicon mat and precision engineering test bench",
    "polished optical marble and structured oak office tabletop",
    "matte carbon-black workstation chassis and braided fiber cabling",
    "minimalist Scandinavian studio surface with clean cable routing",
]


def load_keyword_map():
    data = json.loads(KMAP_PATH.read_text("utf-8"))
    by_pillar = {}
    all_paths = set()
    for row in data:
        by_pillar.setdefault(row["pillar"], []).append(row)
        all_paths.add(row["path"])
    return data, by_pillar, all_paths


def stable_hash(text: str) -> int:
    return int(hashlib.md5(text.encode("utf-8")).hexdigest()[:8], 16)


def make_image_meta(slug: str, subject: str, alt: str) -> dict:
    h = stable_hash(slug)
    lens = LENSES[h % len(LENSES)]
    light = LIGHTINGS[(h >> 3) % len(LIGHTINGS)]
    surf = SURFACES[(h >> 6) % len(SURFACES)]
    prompt = (
        f"Authentic editorial photography shot on full-frame camera using {lens}, "
        f"showing {subject}, set against {surf} under {light}. "
        f"Genuine real-world textures and physical proportions, zero text, zero letters, "
        f"zero numbers, zero logos, zero watermarks."
    )
    return {"prompt": prompt, "alt": alt[:150]}


def pick_related(entry: dict, by_pillar: dict, all_paths: set) -> list:
    pillar = entry["pillar"]
    peers = by_pillar[pillar]
    pillar_path = f"/{pillar}/"
    clusters = [x["path"] for x in peers if not x["isPillar"] and x["path"] != entry["path"]]
    if entry["isPillar"]:
        step = max(1, len(clusters) // 4)
        picked = [clusters[i * step] for i in range(4) if i * step < len(clusters)]
        return picked[:4]
    idx = 0
    for i, x in enumerate(peers):
        if x["path"] == entry["path"]:
            idx = i
            break
    chosen = []
    if pillar_path in all_paths:
        chosen.append(pillar_path)
    n = len(clusters)
    if n > 0:
        offsets = [1, 2, max(3, n // 3), max(4, (2 * n) // 3)]
        for off in offsets:
            cand = clusters[(idx + off) % n]
            if cand not in chosen:
                chosen.append(cand)
            if len(chosen) >= 4:
                break
    return chosen[:4]


def clamp_meta_desc(text: str) -> str:
    clean = re.sub(r"\s+", " ", text).strip()
    if len(clean) > 158:
        cut = clean[:155].rsplit(" ", 1)[0].rstrip(",.;:")
        clean = cut + "."
    if len(clean) < 125:
        clean = (clean.rstrip(".") + ". Análisis técnico e inversión en RadarSemis.com.").strip()
    return clean[:158]


def build_seo_title(title: str) -> str:
    base = title.strip()
    if len(base) <= 55:
        return f"{base} | RadarSemis"
    if len(base) <= 68:
        return base
    return base[:65].rsplit(" ", 1)[0] + "…"


def save_article(entry: dict, payload: dict, by_pillar: dict, all_paths: set):
    ART_DIR.mkdir(parents=True, exist_ok=True)
    slug = entry["slug"]
    doc = {
        "slug": slug,
        "pillar": entry["pillar"],
        "path": entry["path"],
        "isPillar": bool(entry["isPillar"]),
        "isTransactional": bool(entry["isTransactional"]),
        "llmAuthored": True,
        "primaryKeyword": entry["primaryKeyword"],
        "title": entry["title"],
        "seoTitle": build_seo_title(entry["title"]),
        "metaDescription": clamp_meta_desc(payload["metaDescription"]),
        "excerpt": payload["excerpt"].strip()[:240],
        "quickAnswer": payload["quickAnswer"].strip(),
        "readingMinutes": int(payload.get("readingMinutes", 8)),
        "image": make_image_meta(slug, payload["imageSubject"], entry["title"]),
        "blocks": payload["blocks"],
        "faqs": payload["faqs"][:4],
        "sources": payload["sources"][:3],
        "related": pick_related(entry, by_pillar, all_paths),
        "datePublished": "2026-12-01",
        "dateModified": "2026-12-01",
        "imageUrl": f"/img/articulos/{slug}.webp",
    }

    assert len(doc["quickAnswer"]) >= 80, f"quickAnswer too short in {slug}"
    assert len(doc["blocks"]) >= 9, f"blocks < 9 in {slug}"
    assert len(doc["faqs"]) >= 3, f"faqs < 3 in {slug}"
    for r in doc["related"]:
        assert r in all_paths, f"invalid related {r} in {slug}"

    out = ART_DIR / f"{slug}.json"
    out.write_text(json.dumps(doc, ensure_ascii=False, indent=2), encoding="utf-8")
    return out
