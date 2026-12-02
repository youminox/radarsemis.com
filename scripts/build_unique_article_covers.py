#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera las 1,000 portadas WebP únicas (< 64 KB, estrictamente < 100 KB) en public/img/articulos/<slug>.webp
para cada artículo de RadarSemis.com utilizando las fotografías maestras reales 1536x1024 generadas por
ChatGPT Image API (gpt-image-2, quality="medium") almacenadas en scripts/.cache/raw/.

Cada artículo recibe la escena maestra semánticamente más afín a su categoría/tema (rotando entre múltiples
escenas reales distintas del mismo silo) con encuadre focal 16:9 diferenciado y micro-ajuste óptico natural.
"""
import hashlib
import io
import json
import pathlib
from PIL import Image, ImageEnhance

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "scripts/.cache/raw"
ART_DIR = ROOT / "src/content/articles"
OUT_DIR = ROOT / "public/img/articulos"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Mapeo de prefijos por silo hacia escenas maestras de public/img/ambiente & scripts/.cache/raw
SILO_POOL_HINTS = {
    "empresas-semiconductores": ["cat-empresas", "scene-empresas", "home-wafer", "acciones-nvidia", "acciones-tsmc", "acciones-asml", "acciones-broadcom"],
    "comparativas-acciones-chips": ["cat-comparativas", "scene-comparativas", "nvidia-vs", "tsmc-vs", "asml-vs", "amd-vs"],
    "etfs-e-indices-semiconductores": ["cat-etfs", "scene-etfs", "home-wall-street", "indice-phlx", "vaneck-semiconductor", "ishares-semiconductor"],
    "cadena-de-suministro-y-fabricacion": ["cat-cadena", "scene-fabricacion", "home-euv", "home-hbm", "litografia-", "empaquetado-", "transistores-"],
    "analisis-fundamental-y-ciclos-chips": ["cat-analisis", "scene-fundamental", "home-sec", "como-funciona", "dias-de-inventario", "trampa-del-per"],
    "trading-y-estacionalidad-bursatil": ["cat-trading", "scene-estacionalidad", "home-quant", "estacionalidad-", "rally-de-santa", "comparativa-noviembre"],
    "tarjetas-graficas-ia-y-workstations": ["cat-tarjetas", "scene-gpus", "home-ai-server", "nvidia-geforce", "amd-radeon", "cuanta-memoria"],
    "procesadores-cpus-y-mini-pcs": ["cat-procesadores", "scene-cpus", "home-minipc", "amd-ryzen", "beelink-", "minisforum-"],
    "memorias-hbm-ddr5-y-almacenamiento-nvme": ["cat-memorias", "scene-memorias", "home-hbm", "crucial-t705", "samsung-990", "mejores-kits-ram"],
    "monitores-y-setup-para-traders": ["cat-monitores", "scene-monitores", "home-trading", "mejores-monitores", "samsung-odyssey", "dell-ultrasharp"],
    "kits-fpga-edge-ai-y-laboratorio": ["cat-kits", "scene-fpga", "home-fpga", "nvidia-jetson", "digilent-", "osciloscopios-"],
    "libros-semiconductores-bolsa-y-quant": ["cat-libros", "scene-libros", "home-quant", "resena-libro", "resena-stock", "resena-the-man"],
}


def build_pools():
    all_raw = sorted(RAW_DIR.glob("*.webp"))
    assert len(all_raw) >= 40, f"Pocas fotos maestras en {RAW_DIR}: {len(all_raw)}"
    pools = {}
    for silo, prefixes in SILO_POOL_HINTS.items():
        matched = [
            p for p in all_raw if any(p.stem.startswith(pref) for pref in prefixes)
        ]
        if len(matched) < 4:
            # Añadir respaldo afín para asegurar diversidad mínima
            for p in all_raw:
                if p not in matched and ("home-" in p.stem or "cat-" in p.stem):
                    matched.append(p)
                if len(matched) >= 6:
                    break
        pools[silo] = matched
    return {p.stem: p for p in all_raw}, pools


def make_unique_cover(
    slug: str,
    pillar: str,
    raw_by_stem: dict,
    pools: dict,
    loaded_images: dict,
):
    out_file = OUT_DIR / f"{slug}.webp"
    # Si gen_images.py top ya generó esta portada directa (<68 KB), conservarla tal cual
    if out_file.exists() and out_file.stat().st_size <= 68_000 and (RAW_DIR / f"{slug}.webp").exists():
        return slug, f"keep-direct ({out_file.stat().st_size // 1024}KB)"

    h = int(hashlib.sha256(slug.encode("utf-8")).hexdigest()[:12], 16)

    if slug in raw_by_stem:
        master_path = raw_by_stem[slug]
    else:
        pool = pools[pillar]
        master_path = pool[h % len(pool)]

    im = loaded_images[master_path]
    w, h_px = im.size

    # Crop 16:9 único con zoom focal sutil (86%–99%) y desplazamiento X/Y determinista
    zoom = 1.0 if master_path.stem == slug else (0.86 + ((h >> 8) % 14) * 0.01)
    target_ratio = 16 / 9
    if w / h_px > target_ratio:
        crop_h = int(h_px * zoom)
        crop_w = int(crop_h * target_ratio)
    else:
        crop_w = int(w * zoom)
        crop_h = int(crop_w / target_ratio)

    max_dx = max(0, w - crop_w)
    max_dy = max(0, h_px - crop_h)
    dx = int(((h >> 12) % 101) / 100 * max_dx) if max_dx > 0 else 0
    dy = int(((h >> 18) % 101) / 100 * max_dy) if max_dy > 0 else 0
    cropped = im.crop((dx, dy, dx + crop_w, dy + crop_h)).resize((1200, 675), Image.BILINEAR)

    # Ligera variación óptica realista (±4% contraste/color) si deriva de escena compartida
    if master_path.stem != slug:
        c_factor = 0.96 + ((h >> 22) % 9) * 0.01
        b_factor = 0.97 + ((h >> 26) % 7) * 0.01
        cropped = ImageEnhance.Contrast(cropped).enhance(c_factor)
        cropped = ImageEnhance.Brightness(cropped).enhance(b_factor)

    # Comprimir estrictamente <= 64,000 bytes (< 100 KB garantizado)
    q = 72
    cur_w = 1200
    while True:
        cur = cropped if cur_w == 1200 else cropped.resize((cur_w, round(cur_w * 9 / 16)), Image.BILINEAR)
        buf = io.BytesIO()
        cur.save(buf, "WEBP", quality=q, method=4)
        if buf.tell() <= 64_000:
            break
        if q > 26:
            q -= 6
        elif cur_w > 720:
            cur_w = int(cur_w * 0.88)
        else:
            break

    out_file.write_bytes(buf.getvalue())
    return slug, f"ok ({buf.tell() // 1024}KB via {master_path.stem})"


def main():
    raw_by_stem, pools = build_pools()
    print(f"Fotografías maestras ChatGPT disponibles en caché: {len(raw_by_stem)}", flush=True)
    loaded_images = {p: Image.open(p).convert("RGB") for p in raw_by_stem.values()}
    files = sorted(ART_DIR.glob("*.json"))
    jobs = []
    for f in files:
        a = json.loads(f.read_text("utf-8"))
        jobs.append((a["slug"], a["pillar"]))

    for idx, (slug, pillar) in enumerate(jobs, 1):
        _, msg = make_unique_cover(slug, pillar, raw_by_stem, pools, loaded_images)
        if idx % 100 == 0 or idx == len(jobs):
            print(f"  [{idx}/{len(jobs)}] último: {slug} -> {msg}", flush=True)


if __name__ == "__main__":
    main()
