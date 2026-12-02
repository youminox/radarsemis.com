#!/usr/bin/env python3
"""
Genera imágenes fotorrealistas, variadas y < 100 KB para RadarSemis.com vía la Edge Function
radarsemis-images (Supabase charlielingan → OpenAI ChatGPT Image API gpt-image-2, quality="medium")
y las comprime en WebP (1200x675 <= 68 KB, estrictamente < 100 KB) en public/img/.

Uso:
  python3 scripts/gen_images.py home        # genera las 60 escenas diversas de Home, 12 silos y pool anti-similitud
  python3 scripts/gen_images.py top         # genera imágenes dedicadas para artículos insignia
  python3 scripts/gen_images.py articles    # genera imágenes individuales por artículo
"""
import json, sys, io, pathlib, urllib.request, concurrent.futures as cf
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/radarsemis-images"
TOKEN = "radarsemis-img-2026"
RAW = ROOT / "scripts/.cache/raw"
RAW.mkdir(parents=True, exist_ok=True)

# 60 escenas fotográficas realistas y deliberadamente distintas en sujeto, ángulo, lente, iluminación y entorno
HOME_PROMPTS = {
    # 12 Escenas Principales de Home y OG
    "home-hero-semis": "Editorial macro-to-wide studio photograph combining an iridescent 300mm rainbow-patterned silicon wafer resting in a precision quartz carrier in the foreground with softly blurred multi-monitor financial stock charts in a modern executive trading studio in the background, crisp natural directional lighting",
    "og-default": "Wide architectural editorial photograph of an institutional semiconductor research and quantitative trading desk featuring a 49-inch curved ultrawide monitor with candlestick charts, a framed 300mm silicon wafer on walnut wood, and hardcover finance books in morning daylight",
    "home-wafer-cleanroom": "Authentic industrial cleanroom photograph through anti-static glass showing a robotic wafer-handling arm lifting a gleaming 300mm silicon wafer inside a warm amber photolithography bay",
    "home-trading-desk": "Ergonomic modern trader home office bathed in soft daylight featuring a 49-inch curved ultrawide monitor above a solid walnut desk, aluminum mechanical keyboard, macro pad, and an uninterruptible power supply tower tucked neatly below",
    "home-wall-street-floor": "Candid street-level architectural photograph of the Financial District stone columns in Lower Manhattan at golden hour with subtle warm motion blur of finance professionals walking past",
    "home-euv-lithography": "High-precision optical engineering close-up of a multi-mirror extreme ultraviolet vacuum chamber assembly with polished stainless steel flanges, copper cooling conduits and laser alignment optics in an ISO Class 1 cleanroom",
    "home-sec-filings": "Overhead sunlit oak desk flat-lay of printed corporate financial balance sheets, a fountain pen, reading glasses, a sleek silver laptop showing quarterly margin bar charts, and an espresso cup",
    "home-quant-almanac": "Warm library study desk scene with an open spiral-bound market seasonality almanac, statistical probability scatter plots on a matte 4K monitor, and brass desk lamp illumination",
    "home-ai-server-rack": "Aisle perspective inside a modern liquid-cooled AI data center showing neatly braided fiber-optic cables, anodized aluminum GPU server blades and cool blue ambient corridor lighting",
    "home-minipc-workstation": "Clean minimalist desk setup showcasing a compact brushed-aluminum Ryzen mini PC no larger than a small book driving three crisp bezel-less 4K IPS monitors simultaneously",
    "home-hbm-interposer": "Extreme 100mm macro engineering photograph of an advanced 2.5D CoWoS silicon interposer package revealing a central logic processor die surrounded by eight gleaming stacked HBM memory cubes on an emerald substrate",
    "home-fpga-lab": "Electronics R&D workbench in natural window light featuring an edge AI developer board with heatsink fan, FPGA evaluation PCB, digital storage oscilloscope probes and precision multimeter",

    # 12 Portadas de Categorías Pilares
    "cat-empresas-semiconductores": "Panoramic corporate campus exterior of a modern glass-and-steel semiconductor headquarters surrounded by manicured green trees under a clear blue sky",
    "cat-comparativas-acciones-chips": "Balanced split-composition studio still life on dark slate showing two distinct silicon processor packages—a massive data center GPU module on the left and a modular multi-chiplet server CPU on the right—under dramatic rim lighting",
    "cat-etfs-e-indices-semiconductores": "Bright financial analyst desk featuring dual 32-inch 4K monitors comparing sector ETF allocation pie charts and multi-year benchmark performance curves beside a notebook",
    "cat-cadena-de-suministro-y-fabricacion": "Automated overhead hoist transport (OHT) pods gliding along ceiling rails inside a spotless semiconductor megafab carrying sealed FOUP wafer carriers",
    "cat-analisis-fundamental-y-ciclos-chips": "Close-up of an equity analyst reviewing semiconductor inventory cycle charts and gross margin tables on a tablet beside a brushed steel calculator in warm afternoon sun",
    "cat-trading-y-estacionalidad-bursatil": "Atmospheric early-morning trader workstation at 9:25 AM before market open with green and red historical monthly heatmap matrices on an ultrawide screen and a steaming mug of black coffee",
    "cat-tarjetas-graficas-ia-y-workstations": "Studio three-quarter hardware photograph of a triple-fan matte black flagship workstation GPU beside an open tempered-glass PC chassis with clean custom power cabling",
    "cat-procesadores-cpus-y-mini-pcs": "Macro studio shot of a gold-pinned desktop microprocessor resting beside its open motherboard socket and a sleek dark-gray aluminum mini workstation PC",
    "cat-memorias-hbm-ddr5-y-almacenamiento-nvme": "Crisp studio hardware arrangement on matte anodized aluminum displaying a PCIe Gen5 M.2 NVMe solid-state drive with copper heatsink alongside a pair of low-profile black DDR5 RAM modules",
    "cat-monitores-y-setup-para-traders": "Wide interior design shot of a Scandinavian-inspired trading study with a dual-stacked monitor arm setup, ergonomic mesh chair, acoustic wood wall slats and soft bias lighting",
    "cat-kits-fpga-edge-ai-y-laboratorio": "Top-down engineering bench flat-lay with a compact AI developer kit, stereo camera module, logic analyzer leads, soldering station and anti-static mat",
    "cat-libros-semiconductores-bolsa-y-quant": "Curated sunlit wooden bookshelf and reading table featuring thick hardcover technology history and quantitative finance books, leather bookmark and warm reading lamp",

    # 36 Escenas Anti-Similitud (3 variantes diferenciadas por cada uno de los 12 silos)
    "scene-empresas-2": "Cleanroom engineer in white bunny suit, hood and nitrile gloves inspecting a patterned 300mm wafer under angled inspection light",
    "scene-empresas-3": "Modern semiconductor test and assembly facility floor with rows of automated wire-bonding and wafer-probing machines",
    "scene-empresas-4": "Architectural dusk view of a high-tech industrial science park reflection pond and illuminated glass research center",

    "scene-comparativas-2": "Two side-by-side wafer die close-ups under a stereo microscope turret in a metallurgy lab with warm halogen illumination",
    "scene-comparativas-3": "Portfolio manager comparing two printed equity valuation tearsheets on a conference room glass table overlooking a city skyline",
    "scene-comparativas-4": "Macro comparison of fiber-optic transceiver modules next to high-speed copper twinax data center cables on white acrylic",

    "scene-etfs-2": "Close-up of a crisp tablet screen displaying diversified portfolio rebalancing bars on a marble coffee table in morning light",
    "scene-etfs-3": "Institutional asset management boardroom with minimalist oak table, leather chairs and subtle financial wall displays",
    "scene-etfs-4": "Hand holding a sleek metal stylus over a printed quarterly sector weight chart on a sunlit desk",

    "scene-fabricacion-2": "Raw monocrystalline cylindrical silicon ingot boule with mirror-like silver surface next to freshly sliced bare silicon wafers",
    "scene-fabricacion-3": "Close-up of a pristine quartz photomask reticle held inside a protective cleanroom carrier box under cool white studio light",
    "scene-fabricacion-4": "Wide-bandgap power electronics silicon carbide (SiC) transparent crystal wafer gleaming under laboratory spotlight",

    "scene-fundamental-2": "Minimalist desk scene with quarterly earnings calendar notes, steel pen, minimalist mechanical watch and laptop spreadsheet",
    "scene-fundamental-3": "Cargo air-freight pallets of shock-protected high-value electronics containers inside a clean logistics terminal",
    "scene-fundamental-4": "Close-up of industrial ultrapure water filtration stainless steel pipes in a semiconductor fab sub-fab utility level",

    "scene-estacionalidad-2": "Wall desk calendar open to December beside a clean multi-chart stock monitor in soft winter window light",
    "scene-estacionalidad-3": "Quantitative researcher writing mathematical probability formulas in a dotted notebook next to a Python code editor screen",
    "scene-estacionalidad-4": "Evening twilight city view from a high-rise apartment trading desk after the closing bell with warm tungsten desk lamp",

    "scene-gpus-2": "Interior view of a dual-GPU workstation tower with brushed aluminum air ducts, braided 16-pin power connectors and Noctua-style cooling fans",
    "scene-gpus-3": "Macro detail of nickel-plated copper heatpipes and dense aluminum fin stack on a high-wattage graphics card",
    "scene-gpus-4": "Data scientist desk running local machine learning benchmarks on a quiet matte-black tower workstation beside two 27-inch monitors",

    "scene-cpus-2": "Close-up of a delidded multi-chiplet processor die showing distinct compute chiplets and I/O die under studio macro lighting",
    "scene-cpus-3": "Underside of a desk VESA mount holding an ultra-compact aluminum mini PC cleanly hidden behind a monitor",
    "scene-cpus-4": "Rear port cluster close-up of a workstation mini PC highlighting dual 2.5G Ethernet, USB4 Type-C, HDMI and DisplayPort connectors",

    "scene-memorias-2": "Technician installing an M.2 NVMe SSD into a motherboard aluminum thermal shield slot with a precision magnetic screwdriver",
    "scene-memorias-3": "Four matching matte-black DDR5 memory sticks populated in a workstation motherboard next to a CPU air cooler",
    "scene-memorias-4": "Compact 4-bay desktop NAS storage enclosure sitting quietly beside a router on a home office shelf",

    "scene-monitores-2": "Vertical 90-degree pivoted 27-inch 4K IPS monitor displaying long-form financial filings beside a main landscape 32-inch monitor",
    "scene-monitores-3": "Close-up of a customizable 15-key LCD macro controller pad resting next to an ergonomic vertical mouse on a felt desk mat",
    "scene-monitores-4": "Pure sinewave LCD uninterruptible power supply (UPS) battery backup unit showing load wattage under a clean standing desk",

    "scene-fpga-2": "Close-up of a Xilinx/Altera style FPGA development board withFMC connector, DIP switches and Ethernet port on an ESD mat",
    "scene-fpga-3": "Compact edge AI vision box connected to an industrial C-mount camera lens inspecting miniature PCB components",
    "scene-fpga-4": "Four-channel digital oscilloscope screen displaying crisp square-wave clock signals on an electronics lab bench",

    "scene-libros-2": "Stack of four hardcover semiconductor, geopolitics and stock market books on a sunlit mid-century walnut side table with coffee",
    "scene-libros-3": "Cozy leather armchair reading corner with an open financial history book, highlighter notes and natural afternoon window light",
    "scene-libros-4": "Minimalist executive desk displaying a curated row of quantitative trading and chip engineering reference volumes between metal bookends",
}


def call(slug: str, prompt: str) -> bytes:
    data = json.dumps(
        {"slug": slug, "prompt": prompt, "folder": "guides", "raw_hq": True}
    ).encode()
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        headers={
            "Content-Type": "application/json",
            "x-radarsemis-token": TOKEN,
        },
    )
    with urllib.request.urlopen(req, timeout=240) as r:
        res = json.loads(r.read())
    if not res.get("ok"):
        raise RuntimeError(res.get("error"))
    with urllib.request.urlopen(res["url"] + "?v=1", timeout=120) as r:
        return r.read()


def save_variants(slug: str, raw_bytes: bytes, outdir: pathlib.Path):
    outdir.mkdir(parents=True, exist_ok=True)
    im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    w, h = im.size
    target = 16 / 9
    if w / h > target:
        nw = int(h * target)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / target)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    # Límite estricto: <= 68 KB para 1200x675 (100 % por debajo de los 100 KB máximos)
    sizes = {"": 1200, "-800": 800, "-400": 400}
    limits = {"": 68_000, "-800": 42_000, "-400": 18_000}
    out = {}
    for suf, width in sizes.items():
        cur_w = width
        q = 78
        while True:
            r = im.resize((cur_w, round(cur_w * 9 / 16)), Image.LANCZOS)
            buf = io.BytesIO()
            r.save(buf, "WEBP", quality=q, method=6)
            if buf.tell() <= limits[suf]:
                break
            if q > 24:
                q -= 5
            elif cur_w > 640:
                cur_w = int(cur_w * 0.88)
            else:
                break
        p = outdir / f"{slug}{suf}.webp"
        p.write_bytes(buf.getvalue())
        out[suf] = buf.tell()
    return out


def job(slug: str, prompt: str, outdir: pathlib.Path):
    final = outdir / f"{slug}.webp"
    if final.exists() and final.stat().st_size <= 68_000:
        return slug, f"skip ({final.stat().st_size // 1024}KB)"
    rawp = RAW / f"{slug}.webp"
    if rawp.exists():
        b = rawp.read_bytes()
    else:
        last = None
        for _ in range(3):
            try:
                b = call(slug, prompt)
                break
            except Exception as e:
                last = e
        else:
            return slug, f"ERROR {last}"
        rawp.write_bytes(b)
    sizes = save_variants(slug, b, outdir)
    return slug, f"ok {sizes[''] // 1024}KB"


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "home"
    tasks = []
    if mode == "home":
        for s, p in HOME_PROMPTS.items():
            tasks.append((s, p, ROOT / "public/img/ambiente"))
    elif mode == "top":
        limit = int(sys.argv[2]) if len(sys.argv) > 2 else 36
        # Selecciona 3 artículos clave por cada uno de los 12 silos para máxima variedad en listados
        by_pillar = {}
        for f in sorted((ROOT / "src/content/articles").glob("*.json")):
            a = json.loads(f.read_text())
            by_pillar.setdefault(a["pillar"], []).append(a)
        picked = []
        per_p = max(1, limit // 12)
        for p_slug, arr in by_pillar.items():
            pillars = [x for x in arr if x.get("isPillar")]
            non_pillars = [x for x in arr if not x.get("isPillar")]
            for x in (pillars + non_pillars)[:per_p]:
                picked.append(x)
        for a in picked[:limit]:
            tasks.append(
                (a["slug"], a["image"]["prompt"], ROOT / "public/img/articulos")
            )
    elif mode == "articles":
        for f in sorted((ROOT / "src/content/articles").glob("*.json")):
            a = json.loads(f.read_text())
            tasks.append(
                (a["slug"], a["image"]["prompt"], ROOT / "public/img/articulos")
            )
    elif mode == "one":
        tasks.append((sys.argv[2], sys.argv[3], ROOT / "public/img/ambiente"))

    with cf.ThreadPoolExecutor(max_workers=8) as ex:
        for slug, status in ex.map(lambda t: job(*t), tasks):
            print(slug, status, flush=True)


if __name__ == "__main__":
    main()
