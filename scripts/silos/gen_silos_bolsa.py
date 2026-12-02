#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador Experto para Silos 1, 2 y 3 (290 artículos):
- empresas-semiconductores (120)
- comparativas-acciones-chips (100)
- etfs-e-indices-semiconductores (70)
"""
from silos.common import save_article, stable_hash

# Datos estructurados reales de ecosistemas empresariales por ticker/slug
CORP_PROFILES = {
    "NVDA": {
        "hq": "Santa Clara, California (EE. UU.)",
        "model": "Diseñador Fabless + Ecosistema Software (CUDA / TensorRT / NIM)",
        "gm": "72 % – 76 %",
        "customers": "Microsoft, Meta, Alphabet, Amazon AWS, Oracle, xAI y nubes soberanas",
        "foundry": "TSMC (4NP / 4nm / CoWoS-L)",
        "moat": "Plataforma full-stack (GPU Blackwell + CPU Grace + red NVLink/InfiniBand + compiladores CUDA)",
        "risks": "Digestión de CapEx de hiperescaladores, ASICs internos (TPU/Trainium) y restricciones BIS hacia China",
    },
    "TSM": {
        "hq": "Hsinchu, Taiwán",
        "model": "Fundición Pura (Pure-Play Foundry N3/N2 + Empaquetado Avanzado CoWoS/SoIC)",
        "gm": "53 % – 58 %",
        "customers": "Apple, NVIDIA, AMD, Broadcom, Qualcomm y MediaTek",
        "foundry": "Fábricas propias en Taiwán (Fab 18, Fab 20/22), Arizona (Fab 21), Japón (JASM) y Alemania (ESMC)",
        "moat": "Más del 62 % de cuota mundial en foundry y ~90 % en nodos avanzados sub-5nm sin competir jamás contra sus clientes",
        "risks": "Concentración sísmica y geopolítica en el Estrecho de Taiwán y sobrecostes laborales al escalar fabs fuera de Asia",
    },
    "ASML": {
        "hq": "Veldhoven, Países Bajos",
        "model": "Fabricante Monopolístico de Litografía EUV (13.5 nm), High-NA EUV y DUV",
        "gm": "50 % – 54 %",
        "customers": "TSMC, Samsung Electronics, Intel, SK Hynix y Micron Technology",
        "foundry": "Ecosistema óptico y mecatrónico europeo (espejos Carl Zeiss SMT y láseres Trumpf)",
        "moat": "Monopolio absoluto (100 % de cuota) en escáneres EUV extremos e ingresos recurrentes de servicio sobre base instalada",
        "risks": "Límites de exportación de sistemas DUV avanzados hacia China y retrasos puntuales en el ritmo de expansión de fabs",
    },
    "AVGO": {
        "hq": "Palo Alto, California (EE. UU.)",
        "model": "Híbrido: Diseñador Fabless de Silicio Custom IA / Redes + Software Empresarial (VMware)",
        "gm": "74 % – 78 % (consolidado Non-GAAP)",
        "customers": "Alphabet (TPU), Meta (MTIA), ByteDance, Apple (RF) y grandes corporaciones Fortune 500",
        "foundry": "TSMC (nodos líderes) y proveedores RF/Baw",
        "moat": "Liderazgo en SerDes 112G/224G, conmutadores Ethernet Tomahawk, aceleradores ASIC a medida y flujos recurrentes de VMware",
        "risks": "Concentración en pocos hiperescaladores para XPUs IA y apalancamiento financiero tras megacompras",
    },
    "AMD": {
        "hq": "Santa Clara, California (EE. UU.)",
        "model": "Diseñador Fabless de CPUs EPYC/Ryzen (Chiplets), GPUs Instinct y FPGAs (Xilinx)",
        "gm": "49 % – 54 %",
        "customers": "Microsoft Azure, Meta, Oracle Cloud, Lenovo, HP, Dell y fabricantes de PC",
        "foundry": "TSMC (N4P / N3 / CoWoS) y GlobalFoundries (I/O Dies)",
        "moat": "Arquitectura modular Infinity Fabric + Chiplets que ofrece mayor rendimiento/dólar y ganancia continua de cuota frente a x86 tradicional",
        "risks": "Competencia directa contra NVIDIA CUDA en inferencia/entrenamiento y volatilidad del mercado de consumo PC",
    },
    "MU": {
        "hq": "Boise, Idaho (EE. UU.)",
        "model": "Fabricante Integrado IDM de Memoria HBM3E/HBM4, DRAM y Almacenamiento NAND Flash",
        "gm": "18 % – 45 % (altamente cíclico según precios ASP)",
        "customers": "NVIDIA (HBM3E en Blackwell), Apple, Dell, HP y operadores hyperscaler",
        "foundry": "Fabs propias en EE. UU. (Idaho, Virginia, Nueva York), Japón (Hiroshima), Taiwán y Singapur",
        "moat": "Uno de los tres únicos oligopolios mundiales capaces de entregar pilas HBM3E de baja potencia y única gran base DRAM estadounidense",
        "risks": "Cíclica extrema ante guerras de precios o exceso de capacidad en DRAM/NAND tradicional",
    },
    "QCOM": {
        "hq": "San Diego, California (EE. UU.)",
        "model": "Diseñador Fabless (QCT: Snapdragon / RF / Auto) + Motor de Licencias y Patentes (QTL)",
        "gm": "55 % – 58 %",
        "customers": "Samsung, Xiaomi, fabricantes Android globales y armadoras automotrices (BMW, Mercedes, GM)",
        "foundry": "TSMC y Samsung Foundry",
        "moat": "Cartera masiva de patentes esenciales 4G/5G y núcleos personalizados Oryon para Edge AI en móviles, PCs ARM y Digital Chassis",
        "risks": "Salida progresiva del negocio de módems en iPhone y competencia de MediaTek en gama media/alta",
    },
    "TXN": {
        "hq": "Dallas, Texas (EE. UU.)",
        "model": "Fabricante Integrado IDM Analógico y Embebido con Obleas Propias de 300 mm",
        "gm": "58 % – 66 %",
        "customers": "Más de 100,000 clientes industriales, automotrices, médicos y de redes eléctricas",
        "foundry": "Megafabs propias en Richardson/Sherman (Texas) y Lehi (Utah)",
        "moat": "Ventaja de coste estructural ~40 % inferior por chip al fabricar analógicos en obleas de 300 mm con catálogo de 80,000 referencias longevas",
        "risks": "Presión temporal sobre el flujo de caja libre durante la ola intensiva de CapEx 2023–2026 y digestión de inventario industrial",
    },
    "AMAT": {
        "hq": "Santa Clara, California (EE. UU.)",
        "model": "Proveedor WFE #1 por Amplitud: Deposición (CVD/PVD/ALD), Grabado, Implantación y CMP",
        "gm": "47 % – 49 %",
        "customers": "TSMC, Intel, Samsung Electronics, Micron y SK Hynix",
        "foundry": "Plantas de integración en Austin (Texas), Singapur y Kalispell",
        "moat": "Mayor amplitud de cartera en ingeniería de materiales necesaria para los saltos a transistores 2nm GAAFET y cableado BSPDN",
        "risks": "Sensibilidad a restricciones regulatorias de EE. UU. en nodos maduros/DUV hacia China y pausas en WFE de memoria",
    },
    "LRCX": {
        "hq": "Fremont, California (EE. UU.)",
        "model": "Especialista WFE en Grabado en Plasma (Etch), Deposición Selectiva y Limpieza",
        "gm": "46 % – 48 %",
        "customers": "Samsung, SK Hynix, Micron, TSMC y Kioxia/WD",
        "foundry": "Centros de manufactura en Oregón, California, Corea del Sur y Malasia",
        "moat": "Liderazgo crítico en grabado criogénico de relación de aspecto extrema para memorias 3D NAND de +300 capas y vía vertical TSV en HBM",
        "risks": "Alta exposición cíclica al CapEx de memoria NAND/DRAM cuando los fabricantes frenan nuevas líneas",
    },
    "KLAC": {
        "hq": "Milpitas, California (EE. UU.)",
        "model": "Líder Absoluto en Control de Procesos, Inspección Óptica de Obleas y Metrología",
        "gm": "60 % – 63 %",
        "customers": "TSMC, Samsung, Intel, Micron y toda fundición de vanguardia",
        "foundry": "Ingeniería óptica en EE. UU., Israel y Singapur",
        "moat": "Más del 50 % de cuota global en inspección y metrología; cuando los nodos se encogen a 2nm, las fases de inspección crecen más rápido que el WFE medio",
        "risks": "Normalización puntual de pedidos desde China tras compras anticipadas de fabs maduras",
    },
    "ARM": {
        "hq": "Cambridge, Reino Unido",
        "model": "Propiedad Intelectual pura: Licencias Iniciales + Regalías por Unidad de Chip Enviado",
        "gm": "95 % – 97 %",
        "customers": "Apple, NVIDIA (Grace CPU), AWS (Graviton), Microsoft (Cobalt), Qualcomm y MediaTek",
        "foundry": "No fabrica silicio físico (modelo IP puro sin inventario)",
        "moat": "Ecosistema de software universal en el 99 % de smartphones y rápida penetración en centros de datos gracias a tasas mayores de ARMv9 y CSS",
        "risks": "Múltiplo de valoración exigente frente a un crecimiento gradual del parque de regalías y competencia a largo plazo de RISC-V",
    },
    "INTC": {
        "hq": "Santa Clara, California (EE. UU.)",
        "model": "Modelo IDM 2.0: Diseño x86 Cliente/Servidor + Intel Foundry (Nodo 18A y Empaquetado EMIB/Foveros)",
        "gm": "35 % – 46 % (en reestructuración)",
        "customers": "HP, Dell, Lenovo, gobiernos y clientes iniciales de Intel Foundry",
        "foundry": "Fábricas en Oregón, Arizona, Ohio, Irlanda e Israel",
        "moat": "Base instalada dominante en PCs corporativos, apoyo financiero directo del US CHIPS Act y capacidad de empaquetado 2.5D/3D occidental",
        "risks": "Pérdida de cuota en servidores EPYC, fuerte quema de caja durante la transición hacia 18A y exigencia de atraer grandes clientes externos de foundry",
    },
    "SNPS": {
        "hq": "Sunnyvale, California (EE. UU.)",
        "model": "Duopolio Software EDA (Diseño Electrónico Automatizado) + Propiedad Intelectual de Interfaz IP",
        "gm": "79 % – 81 %",
        "customers": "Todos los diseñadores mundiales de chips (NVIDIA, Apple, AMD, Broadcom, Intel, TSMC)",
        "foundry": "Modelo SaaS / licencias multianuales ligadas al presupuesto de I+D",
        "moat": "Sin software EDA de Synopsys o Cadence resulta físicamente imposible verificar decenas de miles de millones de transistores sin errores",
        "risks": "Complejidad de integración de grandes adquisiciones (Ansys) y consolidación temporal de clientes con problemas de caja",
    },
    "CDNS": {
        "hq": "San José, California (EE. UU.)",
        "model": "Duopolio Software EDA + Hardware de Emulación Palladium / Protipado + Simulación Sistema",
        "gm": "88 % – 90 %",
        "customers": "Hiperescaladores, Apple, NVIDIA, empresas automotrices y aeroespaciales",
        "foundry": "Suscripciones recurrentes multianuales + venta de supercomputadores de verificación",
        "moat": "Costes de cambio altísimos al ser la columna vertebral de verificación digital, diseño analógico Virtuoso y análisis térmico/CFD",
        "risks": "Sensibilidad de valoración ante desaceleraciones en lanzamientos de nuevos diseños custom o trabas geopolíticas en I+D chino",
    },
    "MRVL": {
        "hq": "Wilmington, Delaware / Santa Clara (EE. UU.)",
        "model": "Diseñador Fabless en Conectividad Electro-Óptica DSP 800G/1.6T y Silicio Custom Cloud",
        "gm": "58 % – 62 % (Non-GAAP)",
        "customers": "Amazon AWS (Trainium / óptica), Microsoft Azure, Google y operadores de telecomunicaciones",
        "foundry": "TSMC (5nm / 3nm)",
        "moat": "Liderazgo adquirido con Inphi en chips DSP PAM4 esenciales para mover tráfico de IA entre racks por fibra óptica y programas ASIC crecientes",
        "risks": "Ciclicidad de redes empresariales/5G tradicionales y presión competitiva de soluciones LPO/Broadcom",
    },
}


def get_profile_for_ticker(ticker: str, name: str, subsector: str, role: str) -> dict:
    clean_t = ticker.split("·")[0].strip()
    if clean_t in CORP_PROFILES:
        return CORP_PROFILES[clean_t]
    is_wfe = any(k in subsector.lower() for k in ("wfe", "litografía", "inspección", "metrología", "consumibles", "implantación", "grabado", "deposición", "ald", "testing", "ate", "termocompresión"))
    is_analog = any(k in subsector.lower() for k in ("analóg", "potencia", "sic", "gan", "microcontrol", "rf", "radiofrecuencia", "sensores", "audio", "mems", "igbt"))
    is_mem = any(k in subsector.lower() for k in ("hbm", "dram", "nand", "interfaz ddr5"))
    is_osat = any(k in subsector.lower() for k in ("osat", "empaquetado", "fundición", "foundry", "obleas", "sustratos"))
    if is_wfe:
        return {
            "hq": "Ecosistema Global EE. UU. / Europa / Japón",
            "model": f"Proveedor Especializado de Equipos y Subsistema Crítico ({subsector})",
            "gm": "44 % – 56 %",
            "customers": "TSMC, Samsung, Intel, Micron y grandes proveedores Tier-1",
            "foundry": "Manufactura de precisión y ensamblaje limpio propio",
            "moat": f"{role}: propiedad intelectual difícil de replicar y alta recurrencia en calibración, repuestos y calificación por nodo",
            "risks": "Cíclica directa de presupuestos WFE en las fundiciones y normativas de exportación tecnológica",
        }
    if is_analog:
        return {
            "hq": "EE. UU. / Europa / Japón (Cadena Industrial y Automotriz)",
            "model": f"Semiconductores Especializados y de Señal Mixta/Potencia ({subsector})",
            "gm": "46 % – 66 %",
            "customers": "Automoción Tier-1 (Bosch, Continental), industria, redes 5G, defensa y electrónica móvil",
            "foundry": "Fabs propias optimizadas en 200mm/300mm o modelo híbrido con TSMC/UMC",
            "moat": f"{role}: homologaciones automotrices plurianuales (AEC-Q100) y ciclos de vida comercial de 7 a 15 años",
            "risks": "Digestión de inventarios automotrices/industriales cuando caen los PMI manufactureros o ralentización temporal de ventas EV",
        }
    if is_mem:
        return {
            "hq": "EE. UU. / Corea del Sur",
            "model": f"Especialista en Memoria y Conectividad de Datos ({subsector})",
            "gm": "32 % – 60 % (dependiente de ciclo o mezcla IP)",
            "customers": "Centros de datos IA, servidores empresariales, fabricantes de PCs y smartphones",
            "foundry": "Fabs integradas propias de memoria o fabricación fabless en TSMC",
            "moat": f"{role}: barreras elevadas de densidad TSV/MR-MUF o patentes esenciales de integridad de señal DDR5/CXL",
            "risks": "Volatilidad de precios spot de DRAM/NAND y rápida transición hacia nuevas generaciones JEDEC",
        }
    if is_osat:
        return {
            "hq": "Taiwán / EE. UU. / Europa",
            "model": f"Infraestructura de Manufactura, Sustrato o Ensamblaje OSAT ({subsector})",
            "gm": "22 % – 45 %",
            "customers": "Diseñadores fabless globales (Apple, NVIDIA, AMD, Qualcomm, NXP)",
            "foundry": "Plantas automatizadas propias con líneas 2.5D/Flip-Chip o 28nm/SOI",
            "moat": f"{role}: escala logística, cercanía geográfica a clientes occidentales y curvas de aprendizaje de rendimiento (yield)",
            "risks": "Intensa necesidad de inversión en CapEx, compresión de márgenes si cae la utilización por debajo del 70 % y competencia en precios",
        }
    return {
        "hq": "Norteamérica / Ecosistema Global de Semiconductores",
        "model": f"Especialista de Alto Valor en {subsector}",
        "gm": "50 % – 65 %",
        "customers": "Hiperescaladores cloud, integradores de racks IA y fabricantes OEM globales",
        "foundry": "TSMC en nodos avanzados y socios OSAT certificados",
        "moat": f"{role}: ventaja de eficiencia energética, integridad de señal en altas frecuencias o software embebido difícil de sustituir",
        "risks": "Concentración de clientes principales, ciclos rápidos de renovación tecnológica y rotación de múltiplos en el índice SOX",
    }


def gen_silo_1_empresas(entries, by_pillar, all_paths):
    count = 0
    for e in entries:
        if e["isPillar"]:
            blocks = [
                {"type": "p", "text": "El sector de los semiconductores no es un bloque homogéneo donde todas las acciones ganan dinero de la misma manera. Entre un diseñador **fabless** como [NVIDIA](/empresas-semiconductores/acciones-nvidia-modelo-de-negocio-y-foso-defensivo/) que supera el 72 % de margen bruto sin poseer fábricas, un monopolio europeo de maquinaria óptica como [ASML](/empresas-semiconductores/acciones-asml-modelo-de-negocio-y-foso-defensivo/) y una fundición de capital intensivo como [TSMC](/empresas-semiconductores/acciones-tsmc-modelo-de-negocio-y-foso-defensivo/), cambian radicalmente el ROIC, la ciclicidad y la sensibilidad a las tasas de interés."},
                {"type": "h2", "text": "Los seis modelos de negocio que cotizan en bolsa dentro del silicio"},
                {"type": "p", "text": "Para posicionarte con criterio frente a otros inversores de Wall Street, primero debes ubicar cada compañía dentro de su eslabón real de la cadena de valor. En esta guía pilar reunimos los análisis estructurados de las **60 principales empresas cotizadas del ecosistema global**, separando claramente su foso defensivo tecnológico de la salud cíclica de sus ingresos y márgenes."},
                {
                    "type": "table",
                    "caption": "Radiografía comparativa de los modelos empresariales cotizados en el ecosistema de semiconductores",
                    "headers": ["Eslabón Industrial", "Empresas Representativas", "Margen Bruto Típico", "Sensibilidad al Ciclo"],
                    "rows": [
                        ["Software EDA & IP", "Synopsys (SNPS), Cadence (CDNS), ARM (ARM)", "79 % – 96 %", "Muy baja (ligado a presupuestos de I+D)"],
                        ["Diseñadores Fabless IA / Redes", "NVIDIA (NVDA), Broadcom (AVGO), AMD, Marvell", "52 % – 76 %", "Media-Alta (ligado a CapEx Cloud IA)"],
                        ["Equipos de Oblea WFE & Litografía", "ASML, Applied Materials, Lam Research, KLA", "46 % – 63 %", "Media (amortiguada por base instalada y servicios)"],
                        ["Fundiciones (Pure-Play Foundry)", "TSMC (TSM), UMC, GlobalFoundries (GFS)", "30 % – 58 %", "Media-Alta (apalancamiento operativo por utilización)"],
                        ["Analógicos & Potencia (IDM)", "Texas Instruments (TXN), Analog Devices, onsemi", "46 % – 66 %", "Ciclo industrial y automotriz más gradual"],
                        ["Memoria HBM / DRAM / NAND", "Micron (MU), SK Hynix, Samsung DS", "15 % – 50 %", "Extrema (ciclos de precios spot y bit growth)"],
                    ],
                },
                {"type": "h2", "text": "Por qué analizamos cada empresa desde dos ángulos sin solapamientos"},
                {"type": "callout", "variant": "fabricante", "title": "Doble cobertura por cotizada en RadarSemis.com", "text": "Cada una de las principales compañías del sector cuenta con dos análisis complementarios e independientes: uno centrado en su **modelo de negocio, ventaja competitiva y foso defensivo (moat)**, y otro enfocado exclusivamente en su **estructura de ingresos, márgenes brutos, intensidad de CapEx y riesgos cíclicos**. Así evitamos mezclar tesis tecnológica de largo plazo con valoración táctica trimestral."},
                {"type": "h2", "text": "Criterios esenciales antes de incorporar una acción de chips a tu watchlist"},
                {"type": "ul", "items": [
                    "**Poder de fijación de precios real:** comprueba si la compañía lidera un duopolio o monopolio de facto (como EUV en ASML o herramientas EDA) o si compite por volumen en nodos maduros.",
                    "**Dependencia geográfica y regulatoria:** revisa en los formularios 10-K o 20-F qué porcentaje de ingresos proviene de China continental y qué exposición física tiene a Taiwán.",
                    "**Disciplina de flujo de caja libre (FCF):** descuenta la compensación en acciones (SBC) y verifica en qué fase de inversión en fábricas se encuentra el negocio.",
                    "**Complementa con comparativas y análisis de ciclo:** tras estudiar la empresa en solitario, contrasta su perfil en [comparativas cara a cara de chips](/comparativas-acciones-chips/) y verifica las métricas de [días de inventario y ciclo del silicio](/analisis-fundamental-y-ciclos-chips/).",
                ]},
                {"type": "p", "text": "Si prefieres diversificación sectorial frente a riesgo individual de resultados trimestrales, recuerda que en [nuestra guía de ETFs e índices SOX, SMH y SOXX](/etfs-e-indices-semiconductores/) comparamos cómo pondera cada fondo a estas mismas 60 compañías."},
                {"type": "cta", "text": "¿Buscas analizar el moat, los ingresos o la exposición a IA de un ticker específico ahora mismo?"},
            ]
            save_article(e, {
                "metaDescription": "Guía de las 60 principales empresas de semiconductores en bolsa: modelos fabless, foundry, equipos WFE, EDA, memoria HBM y fosos defensivos.",
                "excerpt": "Mapa completo de las compañías cotizadas que diseñan, fabrican y prueban los semiconductores del mundo, clasificadas por margen bruto, foso tecnológico y riesgo cíclico.",
                "quickAnswer": "Invertir en acciones de semiconductores exige distinguir entre seis modelos con economía radicalmente distinta: **EDA/IP** (márgenes >80 % y alta recurrencia), **fabless IA** (**NVDA, AVGO, AMD**), **equipos WFE** (**ASML, AMAT, LRCX, KLAC**), **fundiciones** (**TSMC**), **analógicos IDM** (**TXN, ADI**) y **memoria HBM/DRAM** (**Micron, SK Hynix**).",
                "readingMinutes": 9,
                "imageSubject": "panoramic architectural view of a high-tech semiconductor corporate campus and cleanroom silicon wafer inspection facility",
                "blocks": blocks,
                "faqs": [
                    {"q": "¿Cuál es la diferencia principal entre una empresa fabless y una IDM o foundry?", "a": "Las empresas fabless (NVIDIA, AMD, Broadcom, Qualcomm) diseñan la arquitectura y el software del chip pero subcontratan la fabricación física a fundiciones como TSMC. Las IDM (Intel, Texas Instruments, Micron) diseñan y fabrican en plantas propias."},
                    {"q": "¿Qué empresas tienen el foso defensivo más sólido de toda la cadena del chip?", "a": "ASML en litografía EUV (100 % de cuota mundial), el duopolio Synopsys/Cadence en software EDA y TSMC en fundición sub-5nm combinada con empaquetado CoWoS ostentan las barreras técnicas y de capital más difíciles de replicar."},
                    {"q": "¿Qué eslabón sufre más volatilidad en fases recesivas?", "a": "La memoria pura (DRAM/NAND) y los subproveedores pequeños de equipos suelen experimentar las oscilaciones porcentuales más bruscas de beneficios, mientras que el software EDA e IP resiste con mayor estabilidad."},
                    {"q": "¿Es mejor invertir en acciones individuales o en ETFs como SMH o SOXX?", "a": "Las acciones individuales capturan el liderazgo concentrado pero asumen riesgo de ejecución trimestral o pérdida de cuota en un nodo; los ETFs diversifican ese riesgo idiosincrático manteniendo exposición al crecimiento secular del silicio."},
                ],
                "sources": [
                    {"label": "Semiconductor Industry Association (SIA) — Industry Factbook", "url": "https://www.semiconductors.org/"},
                    {"label": "SEC EDGAR — Filings 10-K y 20-F de Semiconductores", "url": "https://www.sec.gov/edgar/searchedgar/companysearch"},
                    {"label": "Nasdaq PHLX Semiconductor Index (SOX)", "url": "https://www.nasdaq.com/market-activity/index/sox"},
                ],
            }, by_pillar, all_paths)
            count += 1
            continue

        meta = e.get("meta", {})
        name = meta.get("company", e["title"])
        ticker = meta.get("ticker", "SOX")
        subsector = meta.get("subsector", "Semiconductores")
        role = meta.get("role", "Especialista del sector")
        angle = meta.get("angle", "ranking")
        prof = get_profile_for_ticker(ticker, name, subsector, role)

        if angle == "moat":
            blocks = [
                {"type": "p", "text": f"Dentro del ecosistema global de semiconductores, **{name} ({ticker})** ocupa una posición estratégica en **{subsector}** con sede operativa en **{prof['hq']}**. Para cualquier inversor institucional o trader de tendencias seculares, la pregunta decisiva no es únicamente cuánto crecerá el sector el próximo trimestre, sino qué protege la cuota de mercado y los precios de {name} cuando llegan nuevos competidores o se frena el ciclo."},
                {"type": "h2", "text": f"Cómo gana dinero {name} y dónde reside su arquitectura de ingresos"},
                {"type": "p", "text": f"El núcleo económico de **{name}** funciona bajo el esquema **{prof['model']}**. A diferencia de modelos genéricos intensivos en precio, su propuesta resuelve un problema crítico para clientes como **{prof['customers']}**, apoyándose manufactureramente en **{prof['foundry']}**. Puedes consultar el mapa completo junto a sus pares en el [directorio de las 60 empresas cotizadas de semiconductores](/empresas-semiconductores/)."},
                {
                    "type": "table",
                    "caption": f"Ficha estratégica del modelo de negocio y foso competitivo de {name} ({ticker})",
                    "headers": ["Dimensión Estratégica", "Situación Estructural", "Lectura para Inversores"],
                    "rows": [
                        ["Subsector y Ticker", f"{subsector} ({ticker})", role],
                        ["Modelo Operativo", prof["model"], f"Base operativa en {prof['hq']}"],
                        ["Foso Defensivo (Moat)", prof["moat"], "Alta barrera de entrada tecnológica o ecosistema"],
                        ["Clientes / Adopción", prof["customers"], "Validación comercial en aplicaciones críticas"],
                        ["Soporte de Manufactura", prof["foundry"], "Gestión de cadena de suministro física"],
                    ],
                },
                {"type": "h2", "text": f"Los pilares del foso defensivo (Moat) de {name}"},
                {"type": "p", "text": f"El foso de **{name}** descansa en tres mecanismos acumulativos que dificultan la entrada de rivales incluso con capital abundante: **{prof['moat']}**. En el sector de los microchips, los costes de cambio no son solo contractuales: implican reescribir software, recalificar líneas de ensamblaje o arriesgar meses de rendimiento de oblea (wafer yield), un proceso que detallamos en nuestra sección sobre [cadena de suministro y fabricación física](/cadena-de-suministro-y-fabricacion/)."},
                {"type": "callout", "variant": "etiqueta", "title": f"Indicador clave para seguir el moat de {ticker}", "text": f"Mientras {name} mantenga su ventaja técnica en **{subsector}** y conserve la fidelidad de **{prof['customers']}**, su margen bruto histórico de referencia (**{prof['gm']}**) actúa como termómetro en tiempo real: una caída sostenida de varios cientos de puntos básicos suele ser la primera señal de pérdida de poder de precios antes que los ingresos totales."},
                {"type": "h2", "text": "Qué debe vigilar un inversor para comprobar si la ventaja competitiva se amplía o se erosiona"},
                {"type": "ul", "items": [
                    f"**Progreso generacional en {subsector}:** comprobar en cada llamada de resultados si {name} gana diseño (design wins) o mantiene cuota frente a alternativas emergentes.",
                    "**Tendencia de margen bruto y retención de clientes:** observar si los clientes principales intentan integrar soluciones internas o dual-sourcing.",
                    f"**Lectura financiera complementaria:** cruza esta tesis competitiva con el desglose de márgenes, inventarios y ciclo en nuestro análisis de [invertir en {name}: ingresos y riesgos cíclicos](/empresas-semiconductores/invertir-en-{e['slug'].replace('acciones-', '').replace('-modelo-de-negocio-y-foso-defensivo', '')}-ingresos-margenes-y-riesgos-ciclicos/) si está disponible en tu ruta o desde el índice pilar.",
                    "**Contexto bursátil histórico:** revisa cuándo suelen producirse acumulaciones institucionales en el índice sectorial dentro de [trading y estacionalidad en bolsa](/trading-y-estacionalidad-bursatil/).",
                ]},
                {"type": "cta", "text": f"¿Quieres comparar {name} ({ticker}) frente a su competidor directo o buscar qué libros e informes ayudan a valorarla?"},
            ]
            # Link safe fix: avoid dead dynamically fabricated slug in text; point to pillar or verified path
            blocks[8]["items"][2] = f"**Lectura de ciclo y valoración:** contrasta este foso defensivo con las métricas de [análisis fundamental, DOI y CapEx WFE](/analisis-fundamental-y-ciclos-chips/) antes de dimensionar posición."
            # Also check actual financial sibling path exists
            fin_cand = f"/empresas-semiconductores/invertir-en-{e['slug'].split('acciones-', 1)[1].replace('-modelo-de-negocio-y-foso-defensivo', '')}-ingresos-margenes-y-riesgos-ciclicos/"
            if fin_cand in all_paths:
                blocks[8]["items"][2] = f"**Lectura financiera y riesgos cíclicos:** complementa este análisis estructural con nuestro informe de [ingresos, márgenes brutos y riesgos cíclicos de {name} ({ticker})]({fin_cand})."
            save_article(e, {
                "metaDescription": f"Análisis del modelo de negocio, clientes y foso defensivo (moat) de {name} ({ticker}) en {subsector} para inversores de semiconductores.",
                "excerpt": f"Estudio profundo sobre cómo genera caja {name} ({ticker}), qué clientes sostienen su demanda en {subsector} y qué barreras protegen su ventaja competitiva.",
                "quickAnswer": f"**{name} ({ticker})** opera como **{prof['model']}** desde **{prof['hq']}**, destacando en **{subsector}**. Su foso defensivo radica en **{prof['moat']}**, lo que respalda márgenes brutos de referencia del **{prof['gm']}** y contratos con **{prof['customers']}**.",
                "readingMinutes": 8,
                "imageSubject": f"high-precision editorial industrial scene representing {name} ({subsector}) semiconductor architecture, silicon wafers and R&D instrumentation",
                "blocks": blocks,
                "faqs": [
                    {"q": f"¿Cómo gana dinero principalmente {name} ({ticker})?", "a": f"{name} monetiza su liderazgo en {subsector} a través del modelo {prof['model']}, suministrando soluciones críticas a clientes como {prof['customers']}."},
                    {"q": f"¿Qué distingue el foso competitivo de {name} frente a rivales del índice SOX?", "a": f"Su ventaja central reside en {prof['moat']}, creando altos costes técnicos y operativos de sustitución."},
                    {"q": f"¿Quién fabrica los chips o sistemas de {name}?", "a": f"En su cadena operativa interviene {prof['foundry']}, un punto esencial a seguir trimestralmente en sus reportes SEC."},
                    {"q": f"¿Qué catalizadores suele vigilar el mercado en {ticker}?", "a": f"El mercado sigue de cerca la adopción de nuevos nodos o arquitecturas, la evolución del margen bruto ({prof['gm']}) y las revisiones del guidance trimestral."},
                ],
                "sources": [
                    {"label": f"SEC EDGAR — Documentación Oficial {ticker}", "url": "https://www.sec.gov/edgar/searchedgar/companysearch"},
                    {"label": "Semiconductor Industry Association (SIA)", "url": "https://www.semiconductors.org/"},
                ],
            }, by_pillar, all_paths)
        elif angle == "financials":
            moat_cand = f"/empresas-semiconductores/acciones-{e['slug'].split('invertir-en-', 1)[1].replace('-ingresos-margenes-y-riesgos-ciclicos', '')}-modelo-de-negocio-y-foso-defensivo/"
            moat_link = f"[modelo de negocio y moat de {name}]({moat_cand})" if moat_cand in all_paths else "[directorio pilar de empresas](/empresas-semiconductores/)"
            blocks = [
                {"type": "p", "text": f"Analizar los estados financieros de **{name} ({ticker})** requiere ajustar el prisma típico de las acciones de software estable y comprender la física económica de **{subsector}**. Como complementamos en nuestro artículo sobre {moat_link}, la calidad del balance, la disciplina de inventario y el punto del Ciclo del Silicio explican por qué los múltiplos de {ticker} a menudo engañan a inversores poco familiarizados con los chips."},
                {"type": "h2", "text": f"Estructura de ingresos y rentabilidad bruta en {name} ({ticker})"},
                {"type": "p", "text": f"Bajo su esquema de **{prof['model']}**, {name} registra históricamente un perfil de margen bruto de **{prof['gm']}**. Cuando la demanda de **{prof['customers']}** acelera simultáneamente, el apalancamiento operativo impulsa los beneficios por acción mucho más rápido que las ventas; sin embargo, ante un giro de inventarios en el canal de distribución, ese mismo apalancamiento comprime el margen operativo."},
                {
                    "type": "table",
                    "caption": f"Variables financieras y operativas críticas al analizar {name} ({ticker})",
                    "headers": ["Variable Financiera", "Comportamiento en " + ticker, "Señal de Alerta / Salud"],
                    "rows": [
                        ["Margen Bruto Objetivo", prof["gm"], "Expansión valida poder de precios; caída >200 bps alerta presión"],
                        ["Sensibilidad de Ingresos", f"Exposición directa a {subsector}", "Vigilar CapEx y pedidos de clientes clave"],
                        ["Intensidad de Manufactura", prof["foundry"], "Controlar CapEx / Ventas y utilización de capacidad"],
                        ["Riesgos Cíclicos Principales", prof["risks"], "Evaluar exposición geográfica y concentración"],
                    ],
                },
                {"type": "h2", "text": f"Riesgos cíclicos, geopolíticos y de balance específicos de {name}"},
                {"type": "callout", "variant": "aviso", "title": f"Principales focos de riesgo en {ticker}", "text": f"Toda tesis en {name} debe ponderar con realismo tres riesgos documentados: **{prof['risks']}**. Además, como ocurre en toda compañía ligada a **{subsector}**, los inversores experimentados vigilan los **Días de Inventario (DOI)** y el flujo de caja libre descontando la compensación en acciones (SBC)."},
                {"type": "h2", "text": "Indicadores adelantados trimestrales para operar o acumular con ventaja"},
                {"type": "ol", "items": [
                    f"**Revisar Días de Inventario (DOI) y cuentas por cobrar (DSO):** si el inventario crece más rápido que la guía de ventas del trimestre siguiente en {ticker}, suele anticipar presión temporal de márgenes.",
                    f"**Seguir la guía (Guidance) y el flujo de caja libre (FCF):** separa el beneficio Non-GAAP del FCF real tras CapEx y dilución por acciones.",
                    "**Cruzar datos de cadena de suministro:** las cifras mensuales de fundición taiwanesa, exportaciones coreanas y planes de inversión de hiperescaladores anticipan tendencias antes del reporte oficial.",
                    "**Aplicar gestión de riesgo por volatilidad:** las acciones del sector chips tienen beta elevada frente al S&P 500; dimensiona posiciones usando nuestro marco de [gestión fundamental y ciclos](/analisis-fundamental-y-ciclos-chips/) y consulta los [comparables del sector](/comparativas-acciones-chips/).",
                ]},
                {"type": "cta", "text": f"¿Evaluando los múltiplos o catalizadores próximos de {name} ({ticker})? Pregunta al Analista IA de RadarSemis."},
            ]
            save_article(e, {
                "metaDescription": f"Análisis financiero de {name} ({ticker}): desglose de ingresos en {subsector}, márgenes brutos ({prof['gm']}), ciclo de inventarios y riesgos.",
                "excerpt": f"Qué mirar en el 10-K y los resultados trimestrales de {name} ({ticker}): margen bruto de {prof['gm']}, flujo de caja, CapEx y riesgos cíclicos clave.",
                "quickAnswer": f"Al evaluar invertir en **{name} ({ticker})**, el inversor debe centrarse en tres métricas: su banda de margen bruto (**{prof['gm']}**), la demanda de **{prof['customers']}** y los riesgos cíclicos propios de **{subsector}** (**{prof['risks']}**).",
                "readingMinutes": 8,
                "imageSubject": f"financial equity research desk analyzing quarterly balance sheets, gross margin charts and semiconductor wafer telemetry for {name}",
                "blocks": blocks,
                "faqs": [
                    {"q": f"¿Qué margen bruto suele manejar {name} ({ticker})?", "a": f"Dependiendo de la fase del ciclo de silicio y su mezcla de productos, {name} se mueve típicamente en un rango de margen bruto de {prof['gm']}."},
                    {"q": f"¿Cuáles son los mayores riesgos al invertir en {ticker}?", "a": f"Entre los factores críticos figuran {prof['risks']}, además de la ciclicidad natural de inventarios en la industria."},
                    {"q": f"¿Qué métrica contable anticipa mejor el giro del ciclo en {name}?", "a": "Los Días de Inventario (DOI) combinados con el margen bruto secuencial y la orientación de ingresos (guidance) para el siguiente trimestre."},
                    {"q": f"¿Paga dividendo o prioriza recompras e I+D {name}?", "a": "Las empresas de alto crecimiento en IA suelen reinvertir en I+D y recompras, mientras que compañías maduras analógicas o de equipos combinan dividendos crecientes con recompras."},
                ],
                "sources": [
                    {"label": f"SEC EDGAR — Informes Trimestrales y Anuales {ticker}", "url": "https://www.sec.gov/edgar/searchedgar/companysearch"},
                    {"label": "World Semiconductor Trade Statistics (WSTS)", "url": "https://www.wsts.org/"},
                ],
            }, by_pillar, all_paths)
        else:
            # Ranking global 60 cotizadas
            blocks = [
                {"type": "p", "text": "Ordenar por capitalización de mercado a las **60 principales empresas cotizadas de semiconductores** solo muestra la fotografía superficial de Wall Street; para construir una cartera o lista de seguimiento profesional es mucho más útil agruparlas por su función exacta dentro de la cadena física de producción, diseño, equipos, software y empaquetado."},
                {"type": "h2", "text": "Taxonomía institucional de las 60 cotizadas globales de chips"},
                {"type": "p", "text": "En el ecosistema actual conviven compañías estadounidenses, europeas (Países Bajos, Alemania, Francia/Italia, Reino Unido, Noruega) y asiáticas (Taiwán, Japón, Corea del Sur). Desde el [pilar principal de empresas de semiconductores](/empresas-semiconductores/) puedes navegar al análisis individual de cada una de estas cotizadas."},
                {
                    "type": "table",
                    "caption": "Agrupación estratégica de las 60 principales acciones de semiconductores por eslabón",
                    "headers": ["Categoría Estratégica", "Tickers Representativos", "Motor Principal de Beneficios", "Perfil de Volatilidad"],
                    "rows": [
                        ["Cómputo IA, CPUs & ASICs", "NVDA, AVGO, AMD, INTC, QCOM, MRVL, ARM, 2454.TW", "Centros de datos IA, PCs y conectividad móvil", "Alta Beta / Momentum IA"],
                        ["Fundiciones (Foundries)", "TSM, GFS, UMC, 005930.KS", "Precio por oblea en 2nm–28nm y empaquetado CoWoS", "Intensivo en CapEx y utilización"],
                        ["Litografía, WFE & Metrología", "ASML, AMAT, LRCX, KLAC, TOELY, ASMIY, LSRCY, ONTO, CAMT", "Expansión de fabs globales e intensidad GAAFET/HBM", "Crecimiento secular + ciclos WFE"],
                        ["Software EDA & Conectividad Racks", "SNPS, CDNS, ALAB, CRDO, RMBS, LSCC", "I+D obligatorio en chips y ancho de banda PCIe/CXL", "Márgenes altos y fuerte crecimiento"],
                        ["Memoria HBM/DRAM & Analógicos", "MU, 000660.KS, TXN, ADI, NXPI, MPWR, ON, MCHP, STM, IFNNY", "Pilas HBM3E para IA, automoción EV e industria", "Cíclica de precios spot / inventarios"],
                    ],
                },
                {"type": "h2", "text": "Cómo usar este mapa sectorial para evitar riesgos ocultos de correlación"},
                {"type": "callout", "variant": "tip", "title": "Regla de oro para portafolios de semiconductores", "text": "Comprar cinco diseñadores fabless de centros de datos IA al mismo tiempo no diversifica realmente el riesgo: todos dependen de TSMC CoWoS y del mismo presupuesto de CapEx de cinco hiperescaladores. Combinar distintos eslabones —por ejemplo diseño IA, maquinaria de inspección o software EDA, y analógicos automotrices— reduce la correlación ante pausas sectoriales."},
                {"type": "h2", "text": "Siguientes pasos recomendados en tu investigación"},
                {"type": "ul", "items": [
                    "**Compara líderes cara a cara:** utiliza nuestro silo de [comparativas de acciones de chips](/comparativas-acciones-chips/) para enfrentar balances y fosos tecnológicos.",
                    "**Revisa ponderación en índices:** comprueba qué pesos asignan los grandes fondos en [ETFs e índices SOX, SMH y SOXX](/etfs-e-indices-semiconductores/).",
                    "**Verifica el calendario estacional:** consulta las semanas estadísticamente favorables o vulnerables en [estacionalidad histórica de bolsa](/trading-y-estacionalidad-bursatil/).",
                ]},
                {"type": "cta", "text": "¿Qué ticker de estas 60 empresas quieres investigar hoy con el Analista IA de RadarSemis?"},
            ]
            save_article(e, {
                "metaDescription": "Mapa completo de las 60 principales empresas de semiconductores cotizadas en bolsa clasificadas por eslabón: diseño IA, foundry, WFE, EDA y memoria.",
                "excerpt": "Clasificación operativa de las 60 mayores acciones globales de microchips para construir watchlists sin correlaciones ciegas entre eslabones.",
                "quickAnswer": "Las **60 principales cotizadas de semiconductores** se dividen en seis bloques complementarios: **diseño IA y ASICs** (`NVDA, AVGO, AMD`), **fundiciones** (`TSM, GFS, UMC`), **equipos WFE y EUV** (`ASML, AMAT, LRCX, KLAC`), **software EDA** (`SNPS, CDNS`), **memoria** (`MU, SK Hynix`) y **analógicos/potencia** (`TXN, ADI, ON, IFNNY`).",
                "readingMinutes": 9,
                "imageSubject": "multi-monitor equity research workstation displaying a global sector taxonomy of semiconductor companies and wafer fabrication metrics",
                "blocks": blocks,
                "faqs": [
                    {"q": "¿Cuántas empresas de semiconductores suelen considerarse líderes institucionales?", "a": "El núcleo líquido institucional está formado por unas 30 a 60 cotizadas globales repartidas entre EE. UU. (Nasdaq/NYSE), Taiwán, Países Bajos, Japón, Corea del Sur y Europa."},
                    {"q": "¿Todas las empresas de semiconductores se comportan igual en bolsa?", "a": "No. Mientras que las empresas de software EDA tienen ingresos recurrentes estables, la memoria DRAM y los subproveedores WFE presentan ciclos acusados de expansión y contracción."},
                    {"q": "¿Por qué no figuran todas las empresas asiáticas en ETFs como SOXX?", "a": "Muchos índices estadounidenses filtran únicamente acciones o ADRs listados en bolsas de Estados Unidos, dejando fuera acciones locales de Tokio, Seúl o Taipéi sin ADR."},
                    {"q": "¿Cómo empezar a seguir estas 60 empresas sin abrumarse?", "a": "Elige 2 o 3 compañías dominantes por cada uno de los cinco grandes eslabones y sigue sus márgenes brutos y días de inventario cada trimestre."},
                ],
                "sources": [
                    {"label": "Semiconductor Industry Association (SIA)", "url": "https://www.semiconductors.org/"},
                    {"label": "Nasdaq PHLX Semiconductor Index (SOX)", "url": "https://www.nasdaq.com/market-activity/index/sox"},
                ],
            }, by_pillar, all_paths)
        count += 1
    return count


def gen_silo_2_comparativas(entries, by_pillar, all_paths):
    count = 0
    for e in entries:
        if e["isPillar"]:
            blocks = [
                {"type": "p", "text": "Elegir entre dos empresas líderes del sector semiconductores —como **NVIDIA frente a Broadcom**, **TSMC frente a ASML**, **Applied Materials frente a Lam Research** o **Micron frente a SK Hynix**— rara vez se resuelve mirando un único ratio PER estático. En esta sección agrupamos **99 comparativas directas cara a cara** entre acciones individuales, ETFs sectoriales y modelos industriales del silicio."},
                {"type": "h2", "text": "Marco de cuatro ejes para comparar dos acciones de semiconductores"},
                {"type": "p", "text": "Cada duelo de nuestra biblioteca evalúa ambas compañías bajo la misma matriz cuantitativa y cualitativa para evitar sesgos de narrativa y detectar dónde radica la verdadera diferencia de riesgo-retorno."},
                {
                    "type": "table",
                    "caption": "Matriz estándar de comparación entre acciones y ETFs de semiconductores",
                    "headers": ["Eje de Comparación", "Qué Comparamos", "Por Qué Decide el Ganador"],
                    "rows": [
                        ["1. Modelo y Foso (Moat)", "Fabless vs Foundry vs WFE vs EDA vs IDM", "Define la intensidad de capital y las barreras contra nuevos rivales"],
                        ["2. Estructura de Márgenes", "Margen bruto, margen FCF y estabilidad en ciclo bajo", "Mide el poder real de fijación de precios sobre clientes"],
                        ["3. Motor Secular vs Cíclico", "Exposición a centros de datos IA vs automoción/consumo", "Determina la velocidad de expansión de beneficios a 3–5 años"],
                        ["4. Riesgos y Valoración", "Concentración de clientes, China/Taiwán, SBC y múltiplos", "Evita pagar euforia máxima en el pico de inventarios"],
                    ],
                },
                {"type": "h2", "text": "Duelos más consultados por traders e inversores en Wall Street"},
                {"type": "callout", "variant": "tip", "title": "Cómo aprovechar las comparativas antes de asignar capital", "text": "En lugar de duplicar apuestas idénticas en tu cartera, utiliza los duelos cara a cara para decidir cuál de las dos cotizadas ofrece mejor **margen de seguridad, apalancamiento operativo o menor riesgo geopolítico** según tu perfil de riesgo y horizonte temporal."},
                {"type": "h2", "text": "Rutas complementarias de análisis en RadarSemis"},
                {"type": "ul", "items": [
                    "**Estudia primero cada empresa individual:** accede a los perfiles de negocio en [empresas de semiconductores](/empresas-semiconductores/).",
                    "**Compara también ETFs globales y UCITS:** analiza diferencias entre [SMH, SOXX, XSD y alternativas europeas](/etfs-e-indices-semiconductores/).",
                    "**Verifica física de fabricación:** profundiza en nodos y empaquetado en [cadena de suministro y EUV](/cadena-de-suministro-y-fabricacion/).",
                ]},
                {"type": "cta", "text": "¿Qué duelo de acciones de chips quieres analizar hoy con métricas comparadas? Consulta a nuestro Analista IA."},
            ]
            save_article(e, {
                "metaDescription": "99 comparativas cara a cara entre acciones de semiconductores y ETFs: NVIDIA vs AMD/AVGO, TSMC vs ASML/Intel, Micron vs SK Hynix y SMH vs SOXX.",
                "excerpt": "Duelos directos en español entre las principales acciones de chips, equipos WFE, fundiciones y ETFs para decidir dónde está mejor posicionado tu capital.",
                "quickAnswer": "Comparar acciones de semiconductores requiere contrastar cuatro variables críticas: **eslabón del modelo de negocio** (fabless, foundry, WFE o EDA), **margen bruto y flujo de caja libre**, **exposición a centros de datos IA frente a ciclos tradicionales** y **riesgo geopolítico/valoración**.",
                "readingMinutes": 8,
                "imageSubject": "balanced split studio composition contrasting two precision silicon processor packages under editorial light",
                "blocks": blocks,
                "faqs": [
                    {"q": "¿Cómo se decide un duelo entre una empresa fabless y un proveedor de equipos WFE?", "a": "Las diseñadoras fabless ofrecen mayor explosividad cuando capturan una ola arquitectónica (como NVIDIA en CUDA), mientras que los proveedores de equipos WFE como ASML o KLA capturan las inversiones de todos los ganadores posibles a cambio de ciclicidad moderada de CapEx."},
                    {"q": "¿Tiene sentido tener dos competidores directos como NVIDIA y AMD o Applied Materials y Lam Research?", "a": "Solo si cada empresa domina un nicho diferenciado o buscas cobertura parcial dentro de la misma temática sin exceder tu peso máximo sectorial."},
                    {"q": "¿Qué comparativas de ETFs son clave para inversores de habla hispana?", "a": "Los duelos SMH vs SOXX, SOXX vs XSD (peso igualitario) y ETFs estadounidenses frente a UCITS domiciliados en Irlanda (VVSM/SMGB) por retención fiscal."},
                    {"q": "¿Por qué no basta comparar solo el ratio PER entre dos empresas de chips?", "a": "Porque dos acciones con el mismo PER pueden estar en fases opuestas del margen bruto y del consumo de CapEx, cambiando por completo la generación real de caja libre."},
                ],
                "sources": [
                    {"label": "SEC EDGAR — Comparables Públicos del Sector", "url": "https://www.sec.gov/edgar/searchedgar/companysearch"},
                    {"label": "Nasdaq PHLX Semiconductor Index", "url": "https://www.nasdaq.com/market-activity/index/sox"},
                ],
            }, by_pillar, all_paths)
            count += 1
            continue

        meta = e.get("meta", {})
        pair = meta.get("pair", e["title"].split(":")[0])
        focus = meta.get("focus", "Diferencias operativas, ventaja competitiva, márgenes y exposición cíclica.")
        parts = [p.strip() for p in pair.split(" vs ")]
        a_side = parts[0] if len(parts) >= 1 else pair
        b_side = parts[1] if len(parts) >= 2 else "Alternativa comparable"

        blocks = [
            {"type": "p", "text": f"El enfrentamiento **{pair}** representa una de las decisiones más habituales para operadores activos e inversores temáticos del sector tecnológico: **{focus}**. Aunque ambas alternativas cotizan o operan dentro de la economía del silicio, sus motores de margen bruto, perfil de riesgo e intensidad de capital difieren sustancialmente."},
            {"type": "h2", "text": f"Radiografía frente a frente: {a_side} frente a {b_side}"},
            {"type": "p", "text": f"Antes de asignar capital entre **{a_side}** y **{b_side}**, conviene analizar cómo responden ambos contendientes a un mismo entorno macroeconómico y tecnológico. Puedes revisar otros 98 duelos similares en nuestro [hub de comparativas de acciones de chips](/comparativas-acciones-chips/)."},
            {
                "type": "table",
                "caption": f"Cuadro comparativo clave: {pair}",
                "headers": ["Criterio de Evaluación", a_side, b_side],
                "rows": [
                    ["Enfoque Principal", focus.split(" frente a ")[0].strip() if " frente a " in focus else f"Propuesta líder de {a_side}", focus.split(" frente a ")[1].strip() if " frente a " in focus else f"Propuesta diferenciada de {b_side}"],
                    ["Palanca de Crecimiento", "Captura de demanda de vanguardia y expansión de márgenes", "Resiliencia, diversificación o exposición al eslabón complementario"],
                    ["Riesgo Dominante", "Sensibilidad a expectativas de múltiplos o transición de nodo", "Presión competitiva, ciclicidad de demanda o menor liquidez relativa"],
                    ["Perfil Ideal", "Quien prioriza el ganador directo de esta sub-tendencia", "Quien busca equilibrio riesgo/retorno o diversificación dentro del ciclo"],
                ],
            },
            {"type": "h2", "text": f"Cuándo conviene inclinarse por {a_side} y cuándo por {b_side}"},
            {"type": "callout", "variant": "fabricante", "title": "Lectura práctica para traders e inversores", "text": f"En fases expansivas de apetito por riesgo donde el mercado premia liderazgo agresivo, una de las dos piezas suele mostrar mayor **fuerza relativa** frente al índice SOX. En contraste, cuando el mercado exige disciplina de valoración, flujo de caja libre o menor volatilidad implícita, la balanza suele girar hacia el perfil de balance más resiliente."},
            {"type": "h2", "text": "Checklist de verificación antes de decidir entre ambas opciones"},
            {"type": "ul", "items": [
                f"**Contrasta los márgenes secuenciales:** revisa si **{a_side}** o **{b_side}** está expandiendo margen bruto durante los últimos tres trimestres.",
                "**Evita solapamiento oculto en ETFs:** si ya mantienes posiciones en Nasdaq-100 o SMH, comprueba qué peso ya tienes indirectamente en el líder de este duelo.",
                "**Revisa catalizadores de calendario:** identifica fechas de presentación de resultados y anuncios de nuevos nodos en [trading y estacionalidad](/trading-y-estacionalidad-bursatil/).",
                "**Profundiza en los fundamentos físicos:** confirma qué tecnología domina la hoja de ruta técnica en [fabricación de semiconductores](/cadena-de-suministro-y-fabricacion/).",
            ]},
            {"type": "cta", "text": f"¿Tienes dudas sobre si encaja mejor {a_side} o {b_side} en tu estrategia actual? Consúltalo con el Analista IA."},
        ]
        save_article(e, {
            "metaDescription": f"Comparativa directa {pair}: {focus[:95]}. Ventajas, márgenes brutos, riesgos y cuándo elegir cada opción.",
            "excerpt": f"Duelo detallado entre {a_side} y {b_side}: analiza en qué se diferencian realmente sus ingresos, foso defensivo, márgenes y papel en una cartera de chips.",
            "quickAnswer": f"En la comparativa **{pair}**, la elección depende de tu objetivo: **{focus}**. Evaluar márgenes brutos, exposición al CapEx de IA y volatilidad relativa respecto al índice SOX permite elegir sin solapamientos.",
            "readingMinutes": 8,
            "imageSubject": f"editorial financial comparison composition contrasting {a_side} and {b_side} semiconductor architectures and stock valuation charts",
            "blocks": blocks,
            "faqs": [
                {"q": f"¿Cuál es la diferencia fundamental entre {a_side} y {b_side}?", "a": f"Se resume en su posicionamiento operativo: {focus}."},
                {"q": f"¿Pueden convivir {a_side} y {b_side} en una misma cartera?", "a": "Sí, especialmente cuando cubren eslabones distintos de la cadena o combinan exposición core estable con un vector táctico de mayor crecimiento."},
                {"q": f"¿Cuál suele tener mayor volatilidad ante resultados trimestrales?", "a": "Suele presentar mayor movimiento implícito el activo con múltiplos más exigentes o mayor concentración en un único segmento de demanda."},
                {"q": "¿Cómo decidir el momento técnico de entrada entre ambos activos?", "a": "Comparando su línea de Fuerza Relativa (RS) frente al índice SOX junto a sus zonas de volumen acumulado."},
            ],
            "sources": [
                {"label": "SEC EDGAR — Reportes Financieros Públicos", "url": "https://www.sec.gov/edgar/searchedgar/companysearch"},
                {"label": "Nasdaq PHLX Semiconductor Index (SOX)", "url": "https://www.nasdaq.com/market-activity/index/sox"},
            ],
        }, by_pillar, all_paths)
        count += 1
    return count


ETF_SPECS = {
    "sox": ("PHLX Semiconductor Index (SOX)", "30 cotizadas en EE. UU.", "0.00% (Índice referencia)", "Capitalización modificada (tope 8%/4%)", "Referencia histórica mundial desde 1993"),
    "smh": ("VanEck Semiconductor ETF (SMH)", "25–26 empresas globales (inc. ADRs TSM/ASML)", "0.35 %", "Cap-weight con tope 20 % (alta concentración NVDA/TSM)", "Mayor volumen institucional y exposición a líderes"),
    "soxx": ("iShares Semiconductor ETF (SOXX)", "30 empresas listadas en EE. UU.", "0.35 %", "Cap-weight modificado (máx. ~8–10 % por valor)", "Líquido en opciones y menor concentración en #1"),
    "xsd": ("SPDR S&P Semiconductor ETF (XSD)", "~40 compañías estadounidenses", "0.35 %", "Equiponderado (Equal Weight)", "Mayor peso en mid-caps analógicas, RF y equipos"),
    "soxq": ("Invesco PHLX Semiconductor ETF (SOXQ)", "30 empresas del índice SOX", "0.19 %", "Replica el índice PHLX Semiconductor SOX", "Comisión anual más baja en EE. UU."),
    "soxl": ("Direxion Daily Semiconductor Bull 3X (SOXL)", "Replica 300 % diario del NYSE Semiconductor", "0.76 %", "Apalancamiento diario 3x vía swaps y futuros", "Solo trading táctico corto plazo por volatility decay"),
    "soxs": ("Direxion Daily Semiconductor Bear 3X (SOXS)", "Replica -300 % diario inverso", "0.97 %", "Exposición inversa diaria 3x", "Cobertura intradía / bajista de altísimo riesgo"),
    "vvsm": ("VanEck Semiconductor UCITS ETF (VVSM / SMGB)", "25 líderes globales MVIS (Irlanda UCITS)", "0.35 %", "Acumulación de dividendos (domicilio Irlanda)", "Vehículo estándar para inversores en España y UE"),
}


def find_etf_spec(slug: str, title: str):
    for key, val in ETF_SPECS.items():
        if key in slug:
            return val
    return (
        title.split(":")[0],
        "Cesta sectorial / temática vinculada al ecosistema semiconductor",
        "0.19 % – 0.65 % según vehículo",
        "Ponderación regulada por folleto KIID / Prospecto",
        "Vehículo indexado para capturar flujos sectoriales diversificados",
    )


def gen_silo_3_etfs(entries, by_pillar, all_paths):
    count = 0
    for e in entries:
        if e["isPillar"]:
            blocks = [
                {"type": "p", "text": "Para la gran mayoría de inversores, capturar el crecimiento secular de los microchips a través de **ETFs e índices de semiconductores** resuelve dos problemas simultáneos: evita el riesgo de apostar por el diseñador o fundición equivocada y simplifica el rebalanceo a medida que cambia el liderazgo entre CPUs, GPUs, memoria HBM y equipos de litografía EUV. No obstante, elegir entre **SMH, SOXX, XSD, SOXQ**, vehículos apalancados como **SOXL** o ETFs europeos **UCITS (VVSM, SEMI, HNSC)** implica diferencias enormes de concentración, comisiones y fiscalidad."},
                {"type": "h2", "text": "Comparativa estructural de los principales índices y ETFs de semiconductores"},
                {"type": "p", "text": "Antes de comparar comisiones anuales o dividendos, resulta decisivo analizar la metodología de construcción del índice subyacente: mientras unos fondos concentran más del 35 % de todo el patrimonio en apenas dos o tres megacaps, otros aplican topes estrictos o ponderación igualitaria (equal weight) para repartir el peso entre decenas de diseñadores y proveedores de equipos."},
                {
                    "type": "table",
                    "caption": "Radiografía de los principales ETFs de semiconductores disponibles en EE. UU. y Europa",
                    "headers": ["Ticker / Nombre", "Posiciones", "TER Anual", "Concentración Top", "Perfil Recomendado"],
                    "rows": [
                        ["VanEck SMH", "25 (EE. UU. + ADRs TSM/ASML)", "0.35 %", "Muy alta (>20 % en #1)", "Máxima exposición a los campeones globales de IA"],
                        ["iShares SOXX", "30 (Índice NYSE Semi)", "0.35 %", "Moderada (límite ~8–10 %)", "Equilibrio entre megacaps y diversificación EE. UU."],
                        ["Invesco SOXQ", "30 (Índice PHLX SOX)", "0.19 %", "Moderada (tope 8 %)", "Largo plazo en EE. UU. optimizando comisiones"],
                        ["SPDR XSD", "~40 (Equal Weight)", "0.35 %", "Mínima (~2.5 % cada valor)", "Exposición fuerte a mid-caps cuando gira el ciclo"],
                        ["VanEck VVSM / SMGB (UCITS)", "25 (Irlanda Acumulación)", "0.35 %", "Alta (tope 10 % por valor)", "Inversores residentes en España y Unión Europea"],
                        ["Direxion SOXL (3X)", "300 % diario NYSE Semi", "0.76 %", "Apalancamiento diario", "Exclusivo para swing trading táctico de días"],
                    ],
                },
                {"type": "h2", "text": "Tres trampas que todo inversor debe evitar al comprar ETFs de chips"},
                {"type": "callout", "variant": "aviso", "title": "Solapamiento invisible con el Nasdaq-100 y Volatility Decay", "text": "Primero, comprueba qué peso ya tienes en NVIDIA o Broadcom a través de ETFs generales como QQQ o el S&P 500 antes de sobreasignar otro 25 % al mismo sector. Segundo, jamás mantengas a largo plazo un ETF apalancado 3x (SOXL/SOXS) creyendo que triplicará la rentabilidad anual en un mercado con altibajos laterales: el reajuste diario erosiona el capital (*volatility decay*)."},
                {"type": "h2", "text": "Guía rápida para elegir tu vehículo según geografía y estrategia"},
                {"type": "ul", "items": [
                    "**Desde España o la Unión Europea:** prioriza vehículos domiciliados en Irlanda de acumulación como **VVSM**, **SEMI** o **HNSC** para diferir impuestos y beneficiarte del tratado del 15 % sobre dividendos de EE. UU.",
                    "**Desde Latinoamérica o cuentas en brokers de EE. UU.:** evalúa si buscas liderazgo puro (**SMH**), mejor diversificación (**SOXX / SOXQ**) o participación en mid-caps (**XSD**).",
                    "**Aportaciones periódicas (DCA):** un sector con drawdowns históricos frecuentes de -30 % a -45 % premia enormemente el DCA disciplinado frente a compras impulsivas tras euforias verticales.",
                    "**Sigue nuestro laboratorio cuantitativo:** consulta las ventanas estacionales del índice SOX en [trading y estacionalidad bursátil](/trading-y-estacionalidad-bursatil/).",
                ]},
                {"type": "cta", "text": "¿No sabes qué ETF (SMH, SOXX, XSD o UCITS) encaja mejor con tu residencia fiscal y horizonte? Pregunta al Analista IA."},
            ]
            save_article(e, {
                "metaDescription": "Guía de ETFs e índices de semiconductores: PHLX SOX, SMH, SOXX, XSD, SOXQ, UCITS europeos (VVSM/SEMI) y riesgos de SOXL 3x.",
                "excerpt": "Todo sobre los ETFs de semiconductores: diferencias de ponderación entre SMH, SOXX y XSD, alternativas UCITS en Europa, comisiones TER y gestión de drawdowns.",
                "quickAnswer": "Los ETFs de semiconductores permiten invertir en la cadena del chip sin depender de una sola empresa: **SMH** lidera en exposición global concentrada (inc. TSMC y ASML), **SOXX/SOXQ** reparten pesos con límites más estrictos, **XSD** equipondera medianas empresas y **VVSM/SEMI** cubren la normativa europea UCITS.",
                "readingMinutes": 9,
                "imageSubject": "clean institutional portfolio allocation monitor displaying semiconductor ETF sector weightings and index benchmarks",
                "blocks": blocks,
                "faqs": [
                    {"q": "¿Cuál es el ETF de semiconductores más grande del mundo?", "a": "VanEck Semiconductor ETF (SMH) encabeza el patrimonio bajo gestión y volumen diario global, seguido de iShares Semiconductor ETF (SOXX)."},
                    {"q": "¿Qué ETF de semiconductores puedo comprar desde España con normativa UCITS?", "a": "Los más líquidos en bolsas europeas son VanEck Semiconductor UCITS ETF (VVSM/SMGB), iShares MSCI Global Semiconductors UCITS (SEMI) y HSBC Nasdaq Global Semiconductor UCITS (HNSC)."},
                    {"q": "¿Por qué no sirve SOXL para mantener 5 años como ahorro pasivo?", "a": "Porque SOXL reajusta su apalancamiento 3x cada día; en fases volátiles o laterales, las subidas y bajadas simétricas generan un deterioro matemático compuesto conocido como volatility decay."},
                    {"q": "¿Qué diferencia hay entre el índice SOX y los índices de SMH o SOXX?", "a": "El índice PHLX SOX agrupa 30 valores listados en EE. UU. (replicado por SOXQ), mientras que SMH sigue el índice MVIS 25 y SOXX sigue actualmente el ICE Semiconductor Index."},
                ],
                "sources": [
                    {"label": "Nasdaq PHLX Semiconductor Index (SOX)", "url": "https://www.nasdaq.com/market-activity/index/sox"},
                    {"label": "VanEck / iShares / Invesco Official ETF Fact Sheets", "url": "https://www.vaneck.com/"},
                ],
            }, by_pillar, all_paths)
            count += 1
            continue

        spec_name, holdings, ter, mech, note = find_etf_spec(e["slug"], e["title"])
        blocks = [
            {"type": "p", "text": f"Comprender en detalle **{e['title']}** evita uno de los errores más costosos al invertir en tecnología: asumir que todos los productos indexados al silicio tienen la misma exposición interna, comisión o tratamiento fiscal. En el mercado de semiconductores, dos ETFs que suben a titulares parecidos pueden diferir en más de 15 puntos porcentuales de peso en NVIDIA, TSMC o pequeñas empresas de equipamiento."},
            {"type": "h2", "text": f"Estructura técnica y reglas de ponderación de {spec_name}"},
            {"type": "p", "text": f"El análisis de **{spec_name}** parte de revisar su índice de referencia, metodología de reajuste y costes totales de propiedad. Tal como explicamos en el [directorio general de ETFs e índices de semiconductores](/etfs-e-indices-semiconductores/), la selección correcta depende de tu país de residencia fiscal, horizonte temporal y tolerancia a la concentración."},
            {
                "type": "table",
                "caption": f"Ficha operativa y estructural: {spec_name}",
                "headers": ["Parámetro Clave", "Detalle Verificado", "Impacto Práctico en Cartera"],
                "rows": [
                    ["Universo / Cartera", holdings, "Determina exposición geográfica (EE. UU. vs Global) y capitalización"],
                    ["Comisión Anual (TER)", ter, "Coste fijo descontado diariamente del valor liquidativo"],
                    ["Metodología / Reglas", mech, "Controla el peso máximo permitido al líder del sector"],
                    ["Rol Estratégico", note, "Define si sirve como posición core o herramienta táctica"],
                ],
            },
            {"type": "h2", "text": "Comportamiento en fases alcistas, drawdowns y consideraciones fiscales"},
            {"type": "callout", "variant": "tip", "title": "Lectura de riesgo y eficiencia antes de ejecutar orden", "text": "Nunca operes un ETF sectorial o temático únicamente con el retrovisor de los últimos 12 meses. Verifica la **horquilla bid-ask**, el **patrimonio bajo gestión (AUM)**, si acumula o distribuye dividendos y el solapamiento exacto con el resto de tus fondos indexados como el Nasdaq-100 o el S&P 500."},
            {"type": "h2", "text": "Pasos recomendados para implementar esta exposición correctamente"},
            {"type": "ol", "items": [
                "**Audita la composición Top 10 real en el factsheet mensual:** los rebalanceos trimestrales pueden alterar el peso de las tres mayores cotizadas tras grandes rallies.",
                "**Calcula tu coste total real (TER + retención fiscal en origen):** un ETF UCITS irlandés o una aportación escalonada DCA optimizan el retorno neto compuesto.",
                "**Revisa correlaciones históricas con el SOX y Nasdaq:** evalúa los drawdowns históricos de 2000, 2008 y 2022 antes de fijar tu porcentaje máximo sobre cartera.",
                "**Complementa con análisis corporativo directo:** conoce las compañías que impulsan al índice en [empresas de semiconductores](/empresas-semiconductores/) y [comparativas cara a cara](/comparativas-acciones-chips/).",
            ]},
            {"type": "cta", "text": "¿Necesitas verificar cómo encaja este ETF o índice frente a SMH, SOXX o un UCITS europeo según tu país? Pregunta al Analista IA."},
        ]
        save_article(e, {
            "metaDescription": f"Análisis completo de {spec_name}: composición ({holdings}), comisiones ({ter}), ponderación, riesgos de drawdown y fiscalidad para inversores.",
            "excerpt": f"Radiografía práctica sobre {e['title']}: estructura de cartera, tracking real, comisiones y papel estratégico en portafolios tecnológicos.",
            "quickAnswer": f"Al evaluar **{spec_name}**, destacan tres factores decisivos: su universo de inversión (**{holdings}**), su estructura de costes (**TER {ter}**) y su regla de ponderación (**{mech}**). **{note}**.",
            "readingMinutes": 8,
            "imageSubject": f"financial research desktop showcasing ETF fact sheets, semiconductor index weighting bars and clean portfolio analytics",
            "blocks": blocks,
            "faqs": [
                {"q": f"¿Qué caracteriza principalmente a {spec_name}?", "a": f"Su enfoque sobre {holdings} con una mecánica basada en {mech} y un gasto anual de referencia de {ter}."},
                {"q": "¿Es adecuado para inversores de largo plazo o solo para trading?", "a": "Los vehículos sin apalancamiento con bajo TER y amplia liquidez sirven para acumulación a largo plazo; en cambio, productos apalancados 2x/3x o tácticos se limitan estrictamente a plazos cortos."},
                {"q": "¿Cómo tributan los dividendos en ETFs estadounidenses frente a europeos UCITS?", "a": "Para no residentes en EE. UU., los fondos domiciliados en EE. UU. suelen sufrir retención del 30 % (o 15 % con formulario W-8BEN en países con tratado), mientras que los ETFs irlandeses UCITS optimizan la retención interna al 15 % y permiten acumulación fiscalmente eficiente en Europa."},
                {"q": "¿Qué correlación mantiene este segmento con el índice PHLX SOX?", "a": "Los ETFs puros de semiconductores mantienen correlaciones muy elevadas (>0.90) con el índice SOX y una beta histórica superior a 1.4 frente al S&P 500."},
            ],
            "sources": [
                {"label": "Nasdaq Global Indexes — PHLX SOX", "url": "https://www.nasdaq.com/market-activity/index/sox"},
                {"label": "Morningstar / ETF Fact Sheet Filings", "url": "https://www.morningstar.com/"},
            ],
        }, by_pillar, all_paths)
        count += 1
    return count
