#!/usr/bin/env python3
"""
Auditoría estricta de calidad SEO, cero canibalización y peso de imágenes (< 100 KB) en RadarSemis.com.
"""
import json, pathlib, sys
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART_DIR = ROOT / "src/content/articles"
CATS_FILE = ROOT / "src/data/categories.json"
IMG_DIR = ROOT / "public/img"


def main():
    cats = json.loads(CATS_FILE.read_text("utf-8"))
    expected_by_silo = {c["slug"]: c["targetCount"] for c in cats}

    files = sorted(ART_DIR.glob("*.json"))
    print(f"Archivos JSON encontrados: {len(files)}")
    if len(files) != 1000:
        print(f"ERROR: Se esperaban exactamente 1000 artículos, hay {len(files)}")
        sys.exit(1)

    slugs = []
    paths = []
    kws = []
    titles = []
    by_silo = Counter()
    pillars_found = set()

    all_paths_set = set()
    articles = []
    for f in files:
        a = json.loads(f.read_text("utf-8"))
        articles.append(a)
        all_paths_set.add(a["path"])

    for a in articles:
        assert a.get("slug"), f"Missing slug in {a}"
        assert a.get("pillar") in expected_by_silo, f"Unknown pillar {a.get('pillar')}"
        assert a.get("title") and len(a["title"]) >= 25, f"Short title: {a.get('title')}"
        assert a.get("quickAnswer") and len(a["quickAnswer"]) >= 80, f"Short quickAnswer in {a['slug']}"
        assert isinstance(a.get("blocks"), list) and len(a["blocks"]) >= 7, f"Too few blocks in {a['slug']}"
        assert isinstance(a.get("faqs"), list) and len(a["faqs"]) >= 3, f"Too few FAQs in {a['slug']}"

        slugs.append(a["slug"])
        paths.append(a["path"])
        kws.append(a["primaryKeyword"].strip().lower())
        titles.append(a["title"].strip().lower())
        by_silo[a["pillar"]] += 1
        if a.get("isPillar"):
            pillars_found.add(a["pillar"])

        for rel in a.get("related", []):
            assert rel in all_paths_set, f"Broken related path {rel} in {a['slug']}"

    assert len(slugs) == len(set(slugs)), f"Duplicate slugs: {len(slugs) - len(set(slugs))}"
    assert len(paths) == len(set(paths)), f"Duplicate paths: {len(paths) - len(set(paths))}"
    assert len(kws) == len(set(kws)), f"Duplicate primaryKeywords: {len(kws) - len(set(kws))}"
    assert len(titles) == len(set(titles)), f"Duplicate titles: {len(titles) - len(set(titles))}"
    assert len(pillars_found) == 12, f"Expected 12 pillars, found {len(pillars_found)}"

    for silo, exp in expected_by_silo.items():
        got = by_silo[silo]
        assert got == exp, f"Silo {silo}: expected {exp}, got {got}"
        print(f"  ✓ {silo}: {got}/{exp} artículos (1 pilar + {got - 1} clúster)")

    # Verificar que todas las imágenes en public/img sean < 100 KB (102,400 bytes)
    if IMG_DIR.exists():
        webp_files = list(IMG_DIR.rglob("*.webp"))
        over = [
            (p, p.stat().st_size)
            for p in webp_files
            if p.stat().st_size >= 100 * 1024
        ]
        print(f"Imágenes WebP auditadas en public/img: {len(webp_files)}")
        if over:
            for p, sz in over:
                print(f"  ERROR imagen >= 100KB: {p} ({sz} bytes)")
            sys.exit(1)
        if webp_files:
            max_kb = max(p.stat().st_size for p in webp_files) / 1024
            avg_kb = sum(p.stat().st_size for p in webp_files) / len(webp_files) / 1024
            print(f"  ✓ 100 % de imágenes < 100 KB (máx: {max_kb:.1f} KB · promedio: {avg_kb:.1f} KB)")

    print("AUDITORÍA SEO SUPERADA CON ÉXITO: 1,000 artículos únicos y 0 % canibalización.")


if __name__ == "__main__":
    main()
