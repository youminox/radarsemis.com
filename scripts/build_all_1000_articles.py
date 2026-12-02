#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Orquestador principal para redactar los 1,000 artículos SEO de RadarSemis.com
directamente con el conocimiento experto en Google Antigravity (sin llamadas externas a OpenAI).
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from silos.common import ART_DIR, load_keyword_map
from silos.gen_silos_bolsa import (
    gen_silo_1_empresas,
    gen_silo_2_comparativas,
    gen_silo_3_etfs,
)
from silos.gen_silos_tecnica_trading import (
    gen_silo_4_fabricacion,
    gen_silo_5_fundamental,
    gen_silo_6_trading,
)
from silos.gen_silos_amazon import gen_silos_7_to_12


def main():
    data, by_pillar, all_paths = load_keyword_map()
    assert len(data) == 1000, f"Se esperaban 1,000 temas, hay {len(data)}"

    # Limpiar posibles residuos previos
    if ART_DIR.exists():
        for f in ART_DIR.glob("*.json"):
            f.unlink()

    totals = {}
    totals["empresas-semiconductores"] = gen_silo_1_empresas(
        by_pillar["empresas-semiconductores"], by_pillar, all_paths
    )
    totals["comparativas-acciones-chips"] = gen_silo_2_comparativas(
        by_pillar["comparativas-acciones-chips"], by_pillar, all_paths
    )
    totals["etfs-e-indices-semiconductores"] = gen_silo_3_etfs(
        by_pillar["etfs-e-indices-semiconductores"], by_pillar, all_paths
    )
    totals["cadena-de-suministro-y-fabricacion"] = gen_silo_4_fabricacion(
        by_pillar["cadena-de-suministro-y-fabricacion"], by_pillar, all_paths
    )
    totals["analisis-fundamental-y-ciclos-chips"] = gen_silo_5_fundamental(
        by_pillar["analisis-fundamental-y-ciclos-chips"], by_pillar, all_paths
    )
    totals["trading-y-estacionalidad-bursatil"] = gen_silo_6_trading(
        by_pillar["trading-y-estacionalidad-bursatil"], by_pillar, all_paths
    )

    amazon_silos = [
        "tarjetas-graficas-ia-y-workstations",
        "procesadores-cpus-y-mini-pcs",
        "memorias-hbm-ddr5-y-almacenamiento-nvme",
        "monitores-y-setup-para-traders",
        "kits-fpga-edge-ai-y-laboratorio",
        "libros-semiconductores-bolsa-y-quant",
    ]
    for s in amazon_silos:
        totals[s] = gen_silos_7_to_12(by_pillar[s], by_pillar, all_paths)

    grand = sum(totals.values())
    print(f"Generados {grand} artículos en {ART_DIR}:")
    for k, v in totals.items():
        print(f"  ✓ {k}: {v}")
    assert grand == 1000, f"Total {grand} != 1000"


if __name__ == "__main__":
    main()
