#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador Experto para Silos 4, 5 y 6 (260 artículos):
- cadena-de-suministro-y-fabricacion (90)
- analisis-fundamental-y-ciclos-chips (85)
- trading-y-estacionalidad-bursatil (85)
"""
from silos.common import save_article

# Datos reales de estacionalidad verificados sobre series multidecadales IXIC (50y), DJI (34y) y SOX (31y)
REAL_MONTH_STATS = {
    "enero": ("Enero", "IXIC 50 años: +33 / -17 (66.0 % positivo, media +2.31 %)", "DJI 33 años: +19 / -14 (57.6 %, media +0.23 %)", "SOX 31 años: +18 / -13 (58.1 %, media +3.31 %)"),
    "febrero": ("Febrero", "IXIC 50 años: +26 / -24 (52.0 %, media +0.45 %)", "DJI 34 años: +21 / -13 (61.8 %, media -0.02 %)", "SOX 31 años: +19 / -12 (61.3 %, media +2.59 %)"),
    "marzo": ("Marzo", "IXIC 50 años: +32 / -18 (64.0 %, media +0.61 %)", "DJI 34 años: +22 / -12 (64.7 %, media +0.72 %)", "SOX 31 años: +16 / -15 (51.6 %, media +1.15 %)"),
    "abril": ("Abril", "IXIC 50 años: +33 / -17 (66.0 %, media +1.50 %)", "DJI 34 años: +25 / -9 (73.5 %, media +2.02 %)", "SOX 31 años: +15 / -16 (48.4 %, media +2.05 %)"),
    "mayo": ("Mayo", "IXIC 50 años: +32 / -18 (64.0 %, media +1.56 %)", "DJI 34 años: +22 / -12 (64.7 %, media +0.42 %)", "SOX 31 años: +20 / -11 (64.5 %, media +2.36 %)"),
    "junio": ("Junio", "IXIC 50 años: +31 / -19 (62.0 %, media +1.29 %)", "DJI 34 años: +16 / -18 (47.1 %, media -0.19 %)", "SOX 31 años: +13 / -18 (41.9 %, media +0.20 %)"),
    "julio": ("Julio", "IXIC 50 años: +31 / -19 (62.0 %, media +1.20 %)", "DJI 34 años: +26 / -8 (76.5 %, media +1.65 %)", "SOX 31 años: +18 / -13 (58.1 %, media +1.61 %)"),
    "agosto": ("Agosto", "IXIC 50 años: +29 / -21 (58.0 %, media +0.67 %)", "DJI 34 años: +19 / -15 (55.9 %, media -0.51 %)", "SOX 31 años: +16 / -15 (51.6 %, media -0.37 %)"),
    "septiembre": ("Septiembre", "IXIC 50 años: +27 / -23 (54.0 %, media -0.63 %)", "DJI 34 años: +17 / -17 (50.0 %, media -0.70 %)", "SOX 31 años: +15 / -16 (48.4 %, media -2.05 %)"),
    "octubre": ("Octubre", "IXIC 50 años: +27 / -23 (54.0 %, media +0.52 %)", "DJI 34 años: +22 / -12 (64.7 %, media +1.75 %)", "SOX 31 años: +18 / -13 (58.1 %, media +1.94 %)"),
    "noviembre": ("Noviembre", "IXIC 50 años: +37 / -13 (74.0 %, media +2.57 %)", "DJI 34 años: +26 / -8 (76.5 %, media +2.69 %)", "SOX 31 años: +22 / -9 (71.0 %, media +4.63 %)"),
    "diciembre": ("Diciembre", "IXIC 50 años: +31 / -19 (62.0 %, media +1.59 %; 1.ª sem +30/-20)", "DJI 34 años: +23 / -11 (67.7 %, media +0.97 %; 1.ª sem +23/-11)", "SOX 31 años: +19 / -12 (61.3 %, media +1.13 %; 1.ª sem +24/-7)"),
}


def detect_fab_domain(slug: str):
    if "euv" in slug or "litografia" in slug or "fotomascara" in slug or "fotorresina" in slug:
        return ("Litografía Óptica y Máscaras", "13.5 nm EUV / 193 nm ArFi / 0.55 NA High-NA", "ASML, Carl Zeiss, Lasertec, Tokyo Electron (TOELY)", "Define la densidad mínima de transistores imprimibles por oblea y concentra el mayor monopolio de maquinaria del planeta.")
    if "cowos" in slug or "hybrid" in slug or "soic" in slug or "foveros" in slug or "ucie" in slug or "interposer" in slug or "sustrato" in slug or "info" in slug or "osat" in slug:
        return ("Empaquetado Avanzado 2.5D/3D y Chiplets", "TSV de silicio, interposers >3× retícula, Hybrid Bonding <9 µm pitch", "TSMC (CoWoS/SoIC), Besi (Hybrid Bonding), Onto (ONTO), Camtek (CAMT), ASE, Amkor", "Se ha convertido en el cuello de botella real que limita cuántas GPUs y aceleradores IA con memoria HBM puede entregar el sector cada trimestre.")
    if "finfet" in slug or "gaafet" in slug or "cfet" in slug or "bspdn" in slug or "nodos" in slug or "ald" in slug or "cvd" in slug or "grabado" in slug or "cmp" in slug or "implantacion" in slug:
        return ("Proceso Front-End y Arquitectura de Transistores", "Nodos 3nm/2nm GAAFET Nanosheet, BSPDN trasero, deposición atómica ALD y plasma criogénico", "TSMC, Samsung, Intel, Applied Materials (AMAT), Lam Research (LRCX), ASM International", "Sustituye los canales verticales FinFET por nanoláminas rodeadas 360° para reducir fugas térmicas y duplicar densidad lógica.")
    if "hbm" in slug or "sram" in slug:
        return ("Jerarquía de Memoria y Apilado Vertical TSV", "Pilas de 8 a 16 capas DRAM con miles de micro-vías TSV e interfaz de 1024 bits", "SK Hynix, Micron (MU), Samsung Electronics, Rambus (RMBS)", "El ancho de banda HBM3E/HBM4 define la velocidad a la que una GPU alimenta los modelos de IA sin quedar ociosa.")
    if "sic" in slug or "gan" in slug or "igbt" in slug:
        return ("Semiconductores Compuestos de Banda Ancha (WBG)", "Carburo de Silicio (SiC) a 800V–1700V y Nitruro de Galio (GaN) de alta frecuencia", "onsemi (ON), STMicroelectronics (STM), Infineon (IFNNY), Axcelis (ACLS)", "Aumenta entre un 5 % y un 10 % la autonomía real de inversores automotrices y mejora la densidad energética de fuentes de servidores IA.")
    if "fotonica" in slug or "opticos" in slug or "serdes" in slug or "switches" in slug or "nvlink" in slug:
        return ("Interconexión de Alta Velocidad y Fotónica", "Señalización PAM4 a 112G/224G, fibra óptica 800G/1.6T y Co-Packaged Optics", "Broadcom (AVGO), Marvell (MRVL), Coherent (COHR), Lumentum (LITE), Astera Labs (ALAB), Credo (CRDO)", "Elimina las pérdidas eléctricas y térmicas cuando decenas de miles de GPUs entrenan un mismo modelo como un único supercomputador.")
    return ("Cadena Física de Suministro y Sala Limpia", "Obleas de 300 mm pureza 11N, salas ISO Clase 1, agua ultrapura UPW y transporte AMHS/FOUP", "Entegris (ENTG), KLA (KLAC), Shin-Etsu, SUMCO, FormFactor (FORM), Teradyne (TER)", "Más de 1,000 etapas físico-químicas durante 12 a 16 semanas exigen tolerancias subnanométricas sin margen de error.")


def gen_silo_4_fabricacion(entries, by_pillar, all_paths):
    count = 0
    for e in entries:
        if e["isPillar"]:
            blocks = [
                {"type": "p", "text": "Detrás de cada titular bursátil sobre NVIDIA, TSMC o ASML existe una proeza de física del estado sólido: **transformar arena de cuarzo común en lingotes monocristalinos de pureza del 99.999999999 % (11N)**, imprimir circuitos con luz ultravioleta extrema de **13.5 nanómetros** y empaquetar decenas de miles de millones de transistores junto a pilas de memoria HBM. En esta sección desglosamos toda la cadena física de suministro para que ningún inversor confunda una ventaja temporal con un monopolio físico real."},
                {"type": "h2", "text": "Las cinco fases físicas del silicio de vanguardia"},
                {"type": "p", "text": "Cada fase industrial cuenta con barreras de propiedad intelectual, requerimientos de pureza química y proveedores altamente especializados que operan bajo oligopolios o monopolios de facto a nivel global."},
                {
                    "type": "table",
                    "caption": "Mapa físico-industrial de la fabricación de un chip moderno",
                    "headers": ["Fase Industrial", "Proceso Físico Clave", "Cuello de Botella Actual", "Líderes Cotizados"],
                    "rows": [
                        ["1. Diseño & EDA", "Verilog/RTL, síntesis física y verificación signoff", "Coste de diseño sub-3nm superior a US$500M por SoC", "SNPS, CDNS, ARM"],
                        ["2. Sustrato & Oblea", "Crecimiento Czochralski 300mm, pulido CMP y SOI", "Pureza 11N y obleas de carburo de silicio sin defectos", "Shin-Etsu, SUMCO, Soitec"],
                        ["3. Front-End (Wafer Fab)", "Litografía EUV/DUV, ALD, grabado en plasma e inspección", "Disponibilidad de High-NA EUV y rendimiento (yield) en 2nm GAA", "ASML, TSMC, AMAT, LRCX, KLAC"],
                        ["4. Empaquetado 2.5D/3D", "CoWoS, Hybrid Bonding cobre-cobre y pilas HBM TSV", "Escasez de interposers grandes y capacidad CoWoS-L", "TSMC, Besi, SK Hynix, MU, AMKR"],
                        ["5. Test & Red Rack", "Wafer Sort, test ATE final, óptica 800G y refrigeración líquida", "Integridad térmica y señalización PAM4 224G", "TER, ATEYY, AVGO, MRVL, COHR"],
                    ],
                },
                {"type": "h2", "text": "Por qué el empaquetado avanzado y los chiplets son el nuevo campo de batalla"},
                {"type": "callout", "variant": "fabricante", "title": "Fin del escalado monolítico simple", "text": "Cuando los chips alcanzaron el límite físico de retícula de litografía (**~858 mm²**) y los costes por transistor en 2nm dejaron de bajar linealmente, la industria adoptó el enfoque **More-than-Moore**: dividir un procesador gigante en múltiples **chiplets** conectados mediante interposers CoWoS o unión directa Hybrid Bonding. Eso trasladó miles de millones de margen hacia el backend avanzado."},
                {"type": "h2", "text": "Cómo usar este conocimiento técnico para invertir mejor"},
                {"type": "ul", "items": [
                    "**Identifica cuellos de botella antes que el consenso:** quien controla el paso limitante (como las líneas CoWoS o las máquinas EUV) dicta los precios y tiempos de entrega.",
                    "**Entiende las noticias corporativas sin jerga opaca:** cuando leas sobre BSPDN, GAAFET o HBM4 en [nuestras noticias diarias](/noticias/), sabrás qué proveedor se beneficia.",
                    "**Conecta la física con las acciones:** profundiza en los perfiles bursátiles en [empresas de semiconductores](/empresas-semiconductores/) y en [análisis fundamental de ciclos](/analisis-fundamental-y-ciclos-chips/).",
                ]},
                {"type": "cta", "text": "¿Quieres entender alguna tecnología de fabricación específica (EUV, GAAFET, CoWoS, SiC o HBM) y qué empresas cotizan en ella? Pregunta al Analista IA."},
            ]
            save_article(e, {
                "metaDescription": "Guía de fabricación y cadena de suministro de semiconductores: litografía EUV 13.5nm, nodos 2nm GAAFET, empaquetado CoWoS, chiplets, HBM y obleas 300mm.",
                "excerpt": "Ingeniería física explicada con claridad para inversores: cómo se fabrica un microchip moderno desde el lingote de silicio hasta el empaquetado 3D en centros de datos.",
                "quickAnswer": "Fabricar un chip avanzado exige más de **1,000 pasos de proceso durante 12 a 16 semanas** sobre obleas de **300 mm**, combinando software EDA, **litografía EUV de 13.5 nm**, transistores **GAAFET** y empaquetado avanzado **CoWoS** con memoria apilada **HBM**.",
                "readingMinutes": 9,
                "imageSubject": "cleanroom photolithography vacuum bay showing robotic arm handling an iridescent 300mm patterned silicon wafer",
                "blocks": blocks,
                "faqs": [
                    {"q": "¿Cuánto tiempo tarda fabricarse una oblea avanzada de semiconductores?", "a": "Entre 12 y 16 semanas continuas atravesando más de 1,000 etapas de litografía, deposición atómica, grabado en plasma, pulido CMP e inspección óptica."},
                    {"q": "¿Por qué ASML tiene monopolio en litografía EUV?", "a": "Porque combinar fuentes láser de potencia extrema sobre gotas de estaño en vacío, espejos ultraplanos de Carl Zeiss y mecatrónica subnanométrica requirió décadas de I+D conjunto irremplazable."},
                    {"q": "¿Qué es el empaquetado CoWoS y por qué todo Wall Street habla de él?", "a": "Es la plataforma 2.5D de TSMC (Chip-on-Wafer-on-Substrate) que interconecta el procesador de IA con múltiples pilas de memoria HBM a velocidades masivas."},
                    {"q": "¿Qué significa que un nodo sea GAAFET frente a FinFET?", "a": "Significa que el electrodo puerta rodea por los cuatro lados unas nanoláminas horizontales de silicio, reduciendo las fugas eléctricas en los nodos de 3nm y 2nm."},
                ],
                "sources": [
                    {"label": "SEMI — Global Semiconductor Equipment & Materials", "url": "https://www.semi.org/"},
                    {"label": "IMEC Nanoelectronics Research", "url": "https://www.imec-int.com/"},
                ],
            }, by_pillar, all_paths)
            count += 1
            continue

        domain, phys, tickers, impact = detect_fab_domain(e["slug"])
        blocks = [
            {"type": "p", "text": f"Dentro de la cadena física de producción de microchips, **{e['title']}** pertenece al eslabón de **{domain}**. Aunque a menudo pasa desapercibido frente al marketing de las GPUs finales, este proceso determina directamente el rendimiento por oblea (*wafer yield*), el techo de consumo energético y el poder real de fijación de precios de compañías como **{tickers}**."},
            {"type": "h2", "text": f"Fundamentos físicos y especificaciones críticas en {domain}"},
            {"type": "p", "text": f"A escala nanométrica y submicrónica, la tolerancia de proceso exige parámetros extremos: **{phys}**. Tal como explicamos en el [pilar completo de cadena de suministro y fabricación](/cadena-de-suministro-y-fabricacion/), cualquier cuello de botella en esta etapa limita de inmediato la capacidad global de entrega de procesadores y memoria para centros de datos o automoción."},
            {
                "type": "table",
                "caption": f"Resumen técnico e impacto bursátil: {e['title'].split(':')[0]}",
                "headers": ["Parámetro de Ingeniería", "Especificación / Dinámica Real", "Relevancia para el Inversor"],
                "rows": [
                    ["Eslabón Industrial", domain, "Ubicación exacta en la cadena Fab / Backend / Materiales"],
                    ["Parámetros Físicos", phys, "Barrera de entrada tecnológica frente a competidores"],
                    ["Actores Cotizados", tickers, "Empresas públicas que monetizan esta tecnología"],
                    ["Impacto en Oferta", impact, "Efecto directo sobre márgenes brutos y CapEx WFE"],
                ],
            },
            {"type": "h2", "text": "Por qué este cuello de botella reordena márgenes brutos en la industria"},
            {"type": "callout", "variant": "etiqueta", "title": "Lectura de ventaja competitiva física", "text": f"{impact} Cuando las fundiciones migran hacia nodos de 3nm, 2nm o integran arquitecturas multi-chiplet, las empresas que dominan este paso ven crecer la intensidad de ingresos por cada oblea procesada."},
            {"type": "h2", "text": "Cómo seguir la evolución de esta tecnología trimestralmente"},
            {"type": "ul", "items": [
                f"**Monitorea las presentaciones técnicas de {tickers}:** revisa avances de rendimiento (*yield*), plazos de entrega (*lead times*) y calificación por clientes Tier-1.",
                "**Observa la inversión en equipos WFE y CapEx de fundiciones:** el gasto en capital de TSMC, Samsung e Intel marca la demanda adelantada en [análisis fundamental y ciclos](/analisis-fundamental-y-ciclos-chips/).",
                "**Contrasta competidores directos:** revisa quién captura mayor cuota en [comparativas de acciones de semiconductores](/comparativas-acciones-chips/).",
                "**Vigila alertas geopolíticas y regulatorias:** controles sobre equipamiento o materiales ultrapuros suelen generar movimientos bruscos en [noticias en vivo](/noticias/).",
            ]},
            {"type": "cta", "text": "¿Quieres saber qué empresas cotizadas tienen mayor exposición pura a esta tecnología de fabricación? Consúltalo con el Analista IA."},
        ]
        save_article(e, {
            "metaDescription": f"Explicación técnica e impacto inversor de {e['title'][:85]}: física del silicio, cuellos de botella y empresas cotizadas ({tickers[:35]}).",
            "excerpt": f"Guía clara para inversores sobre {domain}: parámetros clave ({phys[:80]}) y qué compañías lideran la cadena de suministro.",
            "quickAnswer": f"En la fabricación moderna de semiconductores, este tema se enmarca en **{domain}** (**{phys}**). **{impact}** Entre los protagonistas cotizados destacan **{tickers}**.",
            "readingMinutes": 8,
            "imageSubject": f"authentic cleanroom semiconductor engineering scene depicting {domain} ({phys[:75]}) with optical metrology and wafer fixtures",
            "blocks": blocks,
            "faqs": [
                {"q": f"¿Por qué importa técnicamente {e['title'].split(':')[0]} en la fabricación actual?", "a": f"Porque dentro de {domain}, trabajar bajo parámetros como {phys} determina si un chip alcanza la densidad, eficiencia energética y tasa de chips válidos exigida por la industria."},
                {"q": "¿Qué empresas cotizadas dominan este segmento?", "a": f"Los referentes más estrechamente vinculados en bolsa a esta etapa incluyen a {tickers}."},
                {"q": "¿Cómo afecta esta etapa al margen bruto de las empresas de chips?", "a": "Cuando existe escasez o dominio monopolístico en esta etapa, el proveedor captura márgenes superiores al 50–65 %; si falla el yield en fábrica, los costes por oblea se disparan."},
                {"q": "¿Puede sustituirse fácilmente este proceso a corto plazo?", "a": "No; las calificaciones en sala limpia, materiales ultrapuros y herramientas asociadas requieren entre 3 y 10 años de validación conjunta con fundiciones."},
            ],
            "sources": [
                {"label": "SEMI — Standards & Industry Supply Chain", "url": "https://www.semi.org/"},
                {"label": "IMEC Technical Roadmaps", "url": "https://www.imec-int.com/"},
            ],
        }, by_pillar, all_paths)
        count += 1
    return count


def detect_fund_domain(slug: str):
    if "doi" in slug or "inventario" in slug or "double-ordering" in slug or "channel" in slug or "write-downs" in slug:
        return ("Gestión de Inventarios y Ciclo del Silicio", "DOI = (Inventario Final / Coste de Ventas Trimestral) × 91.25 días", "Anticipar pisos y techos de ciclo antes de que giren los beneficios GAAP", "Vigilar divergencias entre inventario en balance e inventario en distribuidores (Arrow/Avnet)")
    if "wfe" in slug or "capex" in slug or "utilization" in slug or "book-to-bill" in slug or "prepagos" in slug:
        return ("CapEx Industrial, Pedidos y Capacidad Fab", "Ratio Book-to-Bill (>1.05x expansión), Tasa de Utilización (>85 % apalancamiento positivo) e Intensidad WFE", "Proyectar pedidos de maquinaria ASML, AMAT, Lam Research y KLA con 2–3 trimestres de antelación", "Cuidado con contar pedidos dobles (double ordering) como demanda estructural permanente")
    if "dcf" in slug or "ev-ebitda" in slug or "peg" in slug or "p-b" in slug or "sotp" in slug or "regla-del-40" in slug or "mid-cycle" in slug or "per" in slug:
        return ("Múltiplos de Valoración y Beneficio Normalizado", "EV/FCF normalizado, PER sobre BPA Mid-Cycle, P/B histórico en memoria y Regla del 40 en EDA", "Evitar comprar en máximos cíclicos aparentando PER bajo o vender en suelos por pérdidas temporales", "Ajustar el Flujo de Caja Libre restando compensación basada en acciones (SBC)")
    if "china" in slug or "bis" in slug or "chips-act" in slug or "taiwan" in slug or "aranceles" in slug or "pfas" in slug:
        return ("Geopolítica, Subsidios y Marco Regulatorio", "Reglas BIS de exportación, US/EU CHIPS Act (25 % crédito fiscal ITC) y concentración geográfica", "Valorar correctamente el descuento por riesgo geopolítico y los márgenes netos tras subvenciones", "Examinar notas al pie del 10-K/20-F sobre ingresos por geografía real de destino")
    return ("Contabilidad SEC, Macroeconomía y Catalizadores", "Lectura de 10-K/20-F, ventas mensuales Día 10 de TSMC, PMI ISM, Bono 10Y y Guidance", "Separar mejora orgánica de calidad frente a ajustes contables o viento de cola temporal de divisas", "Revisar revisiones de BPA a 12 meses y sesión de Q&A de analistas")


def gen_silo_5_fundamental(entries, by_pillar, all_paths):
    count = 0
    for e in entries:
        if e["isPillar"]:
            blocks = [
                {"type": "p", "text": "El error número uno de quienes llegan al sector de semiconductores desde empresas de software SaaS o consumo estable consiste en **aplicar múltiplos estáticos de PER sin ubicar el punto exacto del Ciclo del Silicio**. En los chips, una acción de memoria puede parecer carísima justo cuando empieza su gran rally alcista —porque los beneficios están deprimidos en el suelo del ciclo— y extremadamente barata a PER 7x en el pico máximo de ingresos antes de una corrección."},
                {"type": "h2", "text": "El tablero de mando fundamental del inversor en semiconductores"},
                {"type": "p", "text": "Combinar las cifras contables trimestrales de la SEC con estadísticas mensuales adelantadas de ventas de fundición y envíos mundiales de la SIA permite anticipar giros del ciclo antes de que queden reflejados en el consenso de beneficios."},
                {
                    "type": "table",
                    "caption": "Indicadores adelantados y métricas institucionales para valorar semiconductores",
                    "headers": ["Métrica Clave", "Fórmula / Umbral", "Qué Señal Emite", "Dónde Se Encuentra"],
                    "rows": [
                        ["Días de Inventario (DOI)", "(Inventario / COGS trimestral) × 91.25", "Subida brusca de DOI + caída de guía alerta desaceleración", "Balance y Estado de Resultados 10-Q"],
                        ["Margen Bruto Secuencial", "Beneficio Bruto / Ingresos (%)", "Expansión valida poder de precios; compresión alerta exceso de oferta", "Cuenta de Pérdidas y Ganancias 10-Q"],
                        ["Ingresos Mensuales Día 10", "Reporte mensual TSMC y cadena Taiwán", "Adelanta el pulso global 6 semanas antes del cierre de trimestre", "Relación con Inversores TSMC / TWSE"],
                        ["CapEx de Hiperescaladores", "CapEx combinado MSFT, GOOGL, META, AMZN", "Sustenta o frena la demanda de GPUs IA, HBM y óptica 800G", "Reportes trimestrales Big Tech"],
                        ["Flujo de Caja Libre Ajustado", "OCF − CapEx − Compensación en Acciones (SBC)", "Mide creación real de riqueza por acción sin dilución oculta", "Estado de Flujos de Efectivo 10-K/10-Q"],
                    ],
                },
                {"type": "h2", "text": "Cómo evitar las trampas contables y cíclicas del 10-K"},
                {"type": "callout", "variant": "aviso", "title": "La paradoja cíclica y el riesgo de concentración", "text": "Nunca confíes únicamente en el beneficio ajustado (Non-GAAP) si la empresa omite gastos recurrentes de compensación en acciones (SBC) que superan el 15 % del flujo operativo. Igualmente, revisa la sección de *Risk Factors* y *Note on Geographic & Customer Concentration*: perder un único cliente que representa el 25 % de las ventas reconfigura la valoración de la noche a la mañana."},
                {"type": "h2", "text": "Ruta de aprendizaje fundamental en RadarSemis"},
                {"type": "ul", "items": [
                    "**Domina la física detrás de los números:** cruza márgenes y CapEx con [cadena de suministro y EUV](/cadena-de-suministro-y-fabricacion/).",
                    "**Elige los mejores modelos de negocio:** contrasta métricas en [empresas de semiconductores](/empresas-semiconductores/) y [comparativas cara a cara](/comparativas-acciones-chips/).",
                    "**Sincroniza el timing:** combina tesis fundamental sólida con las estadísticas de [trading y estacionalidad bursátil](/trading-y-estacionalidad-bursatil/).",
                ]},
                {"type": "cta", "text": "¿Necesitas calcular métricas como Días de Inventario, margen bruto o leer un riesgo del 10-K de alguna empresa? Pregunta al Analista IA."},
            ]
            save_article(e, {
                "metaDescription": "Análisis fundamental de acciones de semiconductores: Ciclo del Silicio, días de inventario DOI, CapEx WFE, lectura de 10-K y valoración por FCF.",
                "excerpt": "Método institucional para valorar acciones de chips sin caer en la trampa del PER cíclico: inventarios, márgenes brutos, SBC y ventas de TSMC.",
                "quickAnswer": "Valorar acciones de semiconductores exige medir **Días de Inventario (DOI)**, **margen bruto secuencial**, **intensidad WFE / CapEx** de fundiciones e hiperescaladores, **flujo de caja libre ajustado por SBC** y riesgos de concentración en los informes **10-K y 20-F**.",
                "readingMinutes": 9,
                "imageSubject": "financial analyst workspace analyzing 10-K SEC balance sheet tables and semiconductor inventory cycle curves on laptop",
                "blocks": blocks,
                "faqs": [
                    {"q": "¿Cómo se calculan los Días de Inventario (DOI) en una empresa de chips?", "a": "Se divide el inventario al cierre del trimestre entre el coste de los bienes vendidos (COGS) del trimestre y se multiplica por 91.25 días."},
                    {"q": "¿Por qué un PER muy bajo puede ser señal de peligro en semiconductores?", "a": "En subsectores muy cíclicos como la memoria DRAM o equipos básicos, un PER aparentemente bajísimo suele ocurrir en el pico máximo de ganancias justo antes de que caigan los precios y beneficios."},
                    {"q": "¿Qué es la compensación basada en acciones (SBC) y cómo afecta?", "a": "Es el pago en acciones a empleados; aunque no salga en efectivo ese trimestre, diluye al accionista o exige gastar caja en recompras para neutralizarla."},
                    {"q": "¿Por qué todo analista vigila el día 10 de cada mes?", "a": "Porque las cotizadas de Taiwán como TSMC y MediaTek están obligadas por ley a publicar sus ingresos mensuales exactos dentro de los primeros 10 días del mes siguiente."},
                ],
                "sources": [
                    {"label": "SEC EDGAR — Corporate Filings Database", "url": "https://www.sec.gov/edgar/searchedgar/companysearch"},
                    {"label": "World Semiconductor Trade Statistics (WSTS)", "url": "https://www.wsts.org/"},
                ],
            }, by_pillar, all_paths)
            count += 1
            continue

        domain, formula, objective, trap = detect_fund_domain(e["slug"])
        blocks = [
            {"type": "p", "text": f"Dentro del análisis financiero de empresas tecnológicas, **{e['title']}** aborda un componente esencial de **{domain}**. Quienes operan o invierten en el índice PHLX Semiconductor (SOX) comprueban rápidamente que los ciclos de oferta de silicio amplifican tanto las subidas como las correcciones cuando no se interpreta correctamente este indicador."},
            {"type": "h2", "text": f"Mecánica analítica: cómo aplicar {domain.lower()} paso a paso"},
            {"type": "p", "text": f"El principio operativo se apoya en medir **{formula}**. Tal como sistematizamos en la [guía maestra de análisis fundamental y ciclos de chips](/analisis-fundamental-y-ciclos-chips/), el objetivo práctico consiste en **{objective.lower()}** antes de que el cambio quede plenamente descontado en el precio."},
            {
                "type": "table",
                "caption": f"Matriz de lectura práctica: {e['title'].split(':')[0]}",
                "headers": ["Elemento de Análisis", "Definición Operativa", "Interpretación en el Ciclo del Silicio"],
                "rows": [
                    ["Área Analítica", domain, "Marco fundamental aplicado a cotizadas de chips"],
                    ["Fórmula / Métrica Base", formula, "Dato cuantificable verificable en reportes SEC/SIA"],
                    ["Objetivo para el Inversor", objective, "Ventaja analítica frente a lecturas superficiales de PER"],
                    ["Trampa Común a Evitar", trap, "Error frecuente que distorsiona decisiones de compra o venta"],
                ],
            },
            {"type": "h2", "text": "Error clásico de interpretación y cómo neutralizarlo"},
            {"type": "callout", "variant": "aviso", "title": "Atención al sesgo cíclico o contable", "text": f"El error habitual consiste en mirar este dato de forma aislada o extrapolar linealmente un trimestre excepcional. Recuerda siempre: **{trap}**. Comparar la evolución de 4 a 8 trimestres consecutivos junto a las empresas comparables del mismo eslabón revela si existe cambio estructural o ruido pasajero."},
            {"type": "h2", "text": "Protocolo operativo recomendado para tus análisis trimestrales"},
            {"type": "ol", "items": [
                "**Extrae el dato oficial de la fuente primaria (10-K, 10-Q, 20-F o SIA/WSTS):** evita depender de resúmenes incompletos sin notas al pie.",
                "**Compara contra su propio rango histórico de 5 a 10 años y contra dos rivales directos:** contextualiza el número relativo frente a sus pares en [comparativas de chips](/comparativas-acciones-chips/).",
                "**Cruza con la realidad física de producción:** valida si hay cuellos de botella de litografía o empaquetado en [cadena de suministro](/cadena-de-suministro-y-fabricacion/).",
                "**Une tesis fundamental con disciplina estacional y técnica:** apóyate en [estacionalidad bursátil y gestión de riesgo](/trading-y-estacionalidad-bursatil/).",
            ]},
            {"type": "cta", "text": "¿Quieres aplicar este análisis fundamental a NVIDIA, TSMC, ASML, Micron u otra acción de tu cartera? Consúltalo al Analista IA."},
        ]
        save_article(e, {
            "metaDescription": f"Guía práctica de análisis fundamental en chips sobre {e['title'][:85]}: fórmula, señales de ciclo y cómo evitar trampas contables.",
            "excerpt": f"Aprende a interpretar {domain} con rigor institucional: qué fórmula usar ({formula[:70]}) y qué error evitar en acciones de semiconductores.",
            "quickAnswer": f"En análisis fundamental de semiconductores, este criterio se integra en **{domain}** mediante **{formula}**. Su función principal es **{objective.lower()}**, evitando el error frecuente de **{trap.lower()}**.",
            "readingMinutes": 8,
            "imageSubject": f"corporate equity research desk displaying quarterly financial report filings and margin trend analysis charts for {domain}",
            "blocks": blocks,
            "faqs": [
                {"q": f"¿Por qué es tan relevante {e['title'].split(':')[0]} en semiconductores?", "a": f"Porque dentro de {domain} permite {objective.lower()} antes de que el mercado ajuste bruscamente sus múltiplos."},
                {"q": "¿Dónde se obtienen los datos fiables para calcular este indicador?", "a": "Principalmente en los estados financieros SEC (formularios 10-K, 10-Q y 20-F), comunicados mensuales de la SIA/WSTS y llamadas de resultados."},
                {"q": "¿Qué error cometen la mayoría de inversores novatos con esta métrica?", "a": f"El fallo más repetido es {trap.lower()}, o extrapolar un único trimestre sin revisar la tendencia de inventario y márgenes."},
                {"q": "¿Sirve igual para empresas fabless que para fabricantes de memoria o equipos?", "a": "El principio general aplica a todo el sector, aunque los umbrales normales cambian según la intensidad de activos fijos y la recurrencia del subsector."},
            ],
            "sources": [
                {"label": "SEC EDGAR — Corporate Filings", "url": "https://www.sec.gov/edgar/searchedgar/companysearch"},
                {"label": "Semiconductor Industry Association (SIA)", "url": "https://www.semiconductors.org/"},
            ],
        }, by_pillar, all_paths)
        count += 1
    return count


def match_month_in_slug(slug: str):
    for m_key, m_tuple in REAL_MONTH_STATS.items():
        if m_key in slug:
            return m_tuple
    return None


def gen_silo_6_trading(entries, by_pillar, all_paths):
    count = 0
    for e in entries:
        if e["isPillar"]:
            blocks = [
                {"type": "p", "text": "Operar acciones volátiles de semiconductores o índices como el **Nasdaq Composite (IXIC)** y el **Dow Jones (DJI)** sin conocer las probabilidades históricas del calendario y la gestión matemática del riesgo equivale a navegar sin brújula. En RadarSemis combinamos análisis técnico institucional con nuestro **cron cuantitativo dominical**, construido sobre **50 años reales de Nasdaq y S&P 500 (1976–2025)**, **34 años de Dow Jones** y **31 años de PHLX Semiconductor (SOX)**."},
                {"type": "h2", "text": "Patrones históricos reales en Dow Jones, Nasdaq y Semiconductores (SOX)"},
                {"type": "p", "text": "Observar el conteo histórico de cierres positivos frente a negativos a lo largo de décadas revela ventanas recurrentes de flujos institucionales —como noviembre, la primera semana de diciembre o el Rally de Santa Claus— que sirven como filtro probabilístico complementario a la tendencia del mercado."},
                {
                    "type": "table",
                    "caption": "Frecuencias históricas verificadas de cierres positivos vs negativos en ventanas clave de Wall Street",
                    "headers": ["Ventana / Patrón Estacional", "Nasdaq Composite (50 años)", "Dow Jones (34 años)", "Semiconductores SOX (31 años)"],
                    "rows": [
                        ["Noviembre completo", "+37 / -13 (74.0 % pos · +2.57 %)", "+26 / -8 (76.5 % pos · +2.69 %)", "+22 / -9 (71.0 % pos · +4.63 %)"],
                        ["Diciembre completo", "+31 / -19 (62.0 % pos · +1.59 %)", "+23 / -11 (67.7 % pos · +0.97 %)", "+19 / -12 (61.3 % pos · +1.13 %)"],
                        ["1.ª Semana de Diciembre", "+30 / -20 (60.0 % pos · +0.79 %)", "+23 / -11 (67.7 % pos · +0.44 %)", "+24 / -7 (77.4 % pos · +1.77 %)"],
                        ["2.ª Semana de Diciembre", "+19 / -31 (38.0 % pos · -0.79 %)", "+17 / -17 (50.0 % · -0.45 %)", "+11 / -20 (35.5 % pos · -1.60 %)"],
                        ["Rally de Santa Claus (7 ses.)", "+35 / -14 (71.4 % pos · +1.42 %)", "Sesgo alcista histórico robusto", "+20 / -10 (66.7 % pos · +2.34 %)"],
                        ["Año Pre-Electoral (Ciclo EE. UU.)", "+10 / -2 (83.3 % pos · +30.6 %)", "Mejor año histórico del ciclo", "+5 / -3 (62.5 % pos · +39.7 %)"],
                    ],
                },
                {"type": "h2", "text": "Cómo usar la estacionalidad sin confundir probabilidad con certeza"},
                {"type": "callout", "variant": "tip", "title": "Confluencia estadística + estructura del precio", "text": "Saber que la 1.ª semana de diciembre cerró positiva **24 de 31 veces en el SOX (77.4 %)** y que la 2.ª semana de diciembre solo subió el **35.5 %** de las veces (por ventas fiscales y consolidación pre-OpEx) no sustituye tu stop-loss: sirve para ajustar tamaño de posición, evitar compras impulsivas justo antes de una ventana débil y aprovechar flujos estadísticos a favor."},
                {"type": "h2", "text": "Herramientas complementarias de ejecución en RadarSemis"},
                {"type": "ul", "items": [
                    "**Simulador interactivo en tiempo real:** explora los 12 meses, las 4 semanas de cada mes y condicionales en [Estadísticas Históricas de Mercado](/estadisticas-mercado/).",
                    "**Lectura de catalizadores diarios:** revisa las 6 crónicas diarias antes de apertura y al cierre en [Noticias en Vivo](/noticias/).",
                    "**Bibliografía cuantitativa recomendada:** consulta el *Stock Trader's Almanac* y obras clave en [libros de bolsa y trading quant](/libros-semiconductores-bolsa-y-quant/).",
                ]},
                {"type": "cta", "text": "¿Quieres consultar la estadística histórica exacta de cualquier mes, semana o patrón de earnings? Pregunta al Analista IA."},
            ]
            save_article(e, {
                "metaDescription": "Trading y estacionalidad bursátil histórica en Dow Jones, Nasdaq y SOX: probabilidades semanales y mensuales, OpEx, Santa Rally y gestión de riesgo ATR.",
                "excerpt": "Estadísticas reales de hasta 50 años en Wall Street aplicadas al trading de semiconductores e índices: frecuencias alcistas/bajistas, earnings y control de riesgo.",
                "quickAnswer": "El laboratorio estadístico de RadarSemis analiza **50 años reales de Nasdaq (IXIC)**, **34 de Dow Jones (DJI)** y **31 de semiconductores (SOX)**: muestra cuántas veces cada mes y semana cerró positivo o negativo (por ej. **Noviembre +37/-13 y 1.ª sem Dic SOX +24/-7**), más reglas de earnings, GEX y riesgo ATR.",
                "readingMinutes": 9,
                "imageSubject": "quantitative financial workstation displaying multi-decade monthly market seasonality heatmaps and candlestick probability curves",
                "blocks": blocks,
                "faqs": [
                    {"q": "¿Cuál es históricamente el mejor mes y el peor mes para el Nasdaq y el SOX?", "a": "Sobre 50 años de Nasdaq (1976–2025) y 31 de SOX, Noviembre lidera en tasa de acierto y retorno medio (+2.57 % IXIC y +4.63 % SOX), mientras Septiembre concentra los peores promedios históricos (-0.63 % IXIC y -2.05 % SOX)."},
                    {"q": "¿La estacionalidad histórica garantiza que una semana subirá o bajará?", "a": "Nunca. Describe una frecuencia pasada sobre décadas de datos que ayuda a contextualizar probabilidades junto con la tendencia actual y gestión estricta del riesgo."},
                    {"q": "¿Qué pasa con las acciones de chips durante la temporada de resultados (earnings)?", "a": "La volatilidad implícita de las opciones descuenta movimientos fuertes; tras publicar, el IV Crush desploma la prima de opciones compradas y suele detonar el Post-Earnings Announcement Drift."},
                    {"q": "¿Dónde puedo consultar la estadística actualizada de la semana actual?", "a": "En nuestro módulo interactivo de la portada y en la sección dedicada /estadisticas-mercado/, alimentada cada domingo por nuestro cron cuantitativo."},
                ],
                "sources": [
                    {"label": "RadarSemis Quantitative Market Statistics Lab", "url": "https://radarsemis.com/estadisticas-mercado/"},
                    {"label": "Nasdaq PHLX Semiconductor Index Data", "url": "https://www.nasdaq.com/market-activity/index/sox"},
                ],
            }, by_pillar, all_paths)
            count += 1
            continue

        m_stat = match_month_in_slug(e["slug"])
        if m_stat and "comparativa-noviembre-vs-diciembre" not in e["slug"]:
            m_name, ixic_s, dji_s, sox_s = m_stat
            blocks = [
                {"type": "p", "text": f"Analizar **{e['title']}** con datos históricos reales elimina los mitos populares de Wall Street y coloca probabilidades verificables sobre la mesa. Al medir cuántos cierres positivos frente a negativos acumularon el **Nasdaq Composite (50 años, 1976–2025)**, el **Dow Jones (34 años)** y el índice **PHLX Semiconductor (SOX, 31 años)** durante **{m_name}**, los operadores descubren patrones claros de liquidez institucional y rotación."},
                {"type": "h2", "text": f"Conteo histórico verificado de {m_name} en Nasdaq, Dow Jones y SOX"},
                {"type": "p", "text": f"Los registros acumulados en nuestra base estadística permiten contrastar cómo se ha comportado {m_name} tanto en el mercado amplio estadounidense como en el subsector más volátil de microchips."},
                {
                    "type": "table",
                    "caption": f"Estadística histórica multidecadal de {m_name} en Wall Street (series reales RadarSemis)",
                    "headers": ["Índice Bursátil", "Historial Medido (Positivos vs Negativos)", "Implicación Operativa"],
                    "rows": [
                        ["Nasdaq Composite (IXIC)", ixic_s, "Termómetro principal de tecnología y megacaps de IA"],
                        ["Dow Jones Industrial (DJI)", dji_s, "Referencia de amplitud e industriales de gran capitalización"],
                        ["PHLX Semiconductor (SOX)", sox_s, "Mayor apalancamiento direccional en fabricantes y diseño de chips"],
                    ],
                },
                {"type": "h2", "text": f"Dinámica semanal dentro de {m_name} y factores estacionales"},
                {"type": "callout", "variant": "fabricante", "title": f"Lectura cuantitativa de {m_name}", "text": f"Incluso dentro de meses históricamente favorables, las distintas semanas del mes se comportan de forma asimétrica debido a los **flujos automáticos de aportación 401(k)** en los primeros días hábiles, los **vencimientos mensuales de opciones (OpEx)** en el tercer viernes y el rebalanceo de final de mes. En nuestro [laboratorio interactivo de estadísticas](/estadisticas-mercado/) puedes revisar cada una de las 4 semanas por separado."},
                {"type": "h2", "text": "Cómo integrar este sesgo histórico en tu plan de trading"},
                {"type": "ul", "items": [
                    "**Combina estacionalidad con tendencia de precio:** un sesgo alcista tiene mucha más tracción cuando el SOX cotiza por encima de su media móvil de 21 y 50 días.",
                    "**Respeta las semanas OpEx y datos macro FOMC/CPI:** los vencimientos de opciones y decisiones de tipos pueden acelerar los movimientos intradía.",
                    "**Dimensiona por ATR real:** las acciones de chips duplican la volatilidad del S&P 500; ajusta el tamaño de posición para no arriesgar más del 1 % de tu capital por operación.",
                    "**Revisa también meses vecinos:** contrasta el cierre anterior y posterior desde la [guía general de estacionalidad](/trading-y-estacionalidad-bursatil/).",
                ]},
                {"type": "cta", "text": "¿Quieres consultar semana a semana las probabilidades históricas de este mes en Nasdaq, Dow y SOX? Pregunta al Analista IA."},
            ]
            quick = f"En las últimas décadas verificadas por RadarSemis, **{m_name}** registró: **{ixic_s}** en Nasdaq, **{dji_s}** en Dow Jones y **{sox_s}** en semiconductores (SOX)."
        else:
            is_nov_dec = "noviembre-vs-diciembre" in e["slug"]
            blocks = [
                {"type": "p", "text": f"Dominar **{e['title']}** marca la diferencia entre operar por corazonadas frente a operar con una metodología cuantitativa replicable. En un sector de alta beta como los semiconductores —donde noticias de TSMC, resultados de NVIDIA o vencimientos de opciones mueven miles de millones en minutos—, combinar contexto estadístico con disciplina matemática protege el capital en las fases de turbulencia."},
                {"type": "h2", "text": "Evidencia estadística, mecánica del patrón y umbrales clave"},
                {"type": "p", "text": "Para aplicar correctamente este concepto debes distinguir la mecánica que genera el flujo institucional en el mercado y evaluar si el patrón coincide con la estructura de tendencia actual del **Nasdaq (IXIC)** y el **índice SOX**. Consulta las series históricas actualizadas en nuestra sección de [estadísticas semanales y mensuales de mercado](/estadisticas-mercado/)."},
                {
                    "type": "table",
                    "caption": f"Guía operativa resumida: {e['title'].split(':')[0]}",
                    "headers": ["Parámetro Táctico", "Criterio / Referencia Cuantitativa", "Aplicación en Acciones de Chips y Nasdaq"],
                    "rows": [
                        ["Base de Evidencia" if not is_nov_dec else "Noviembre (50 años IXIC / 31 SOX)", "Muestra multidecadal (30–50 años) o histórico significativo" if not is_nov_dec else "+37/-13 (74.0 %, +2.57 % IXIC) · +22/-9 (71.0 %, +4.63 % SOX)", "Evita conclusiones sacadas de solo 2 o 3 años aislados"],
                        ["Comparativa / Filtro" if not is_nov_dec else "Diciembre (50 años IXIC / 31 SOX)", "Confluencia con tendencia EMA21/SMA50 y régimen de volatilidad VXN" if not is_nov_dec else "+31/-19 (62.0 %, +1.59 % IXIC) · +19/-12 (61.3 %, +1.13 % SOX)", "Multiplica la tasa de acierto frente a operar contratendencia ciega"],
                        ["Gestión de Riesgo", "Stop técnico definido y riesgo máximo 0.5 % – 1 % de cuenta por idea", "Protege ante gaps overnight de resultados o titulares BIS"],
                        ["Verificación Post-Trade", "Registro en diario con expectativa matemática y Profit Factor", "Permite detectar si ejecutas bien tu sistema en mercado real"],
                    ],
                },
                {"type": "h2", "text": "Errores psicológicos y de ejecución que arruinan la ventaja"},
                {"type": "callout", "variant": "aviso", "title": "Sobreajuste y apalancamiento sin control", "text": "Dos peligros destruyen cualquier ventaja estadística en bolsa: el primero es el **overfitting** (creer que una regla rebuscada funcionará igual siempre); el segundo es aumentar desproporcionadamente el tamaño de posición cuando crees tener una 'semana segura'. En los mercados financieros solo existen probabilidades y gestión de riesgo."},
                {"type": "h2", "text": "Checklist semanal paso a paso para el operador disciplinado"},
                {"type": "ol", "items": [
                    "**Revisa el sesgo semanal e informes del domingo:** consulta el boletín semanal en [Estadísticas de Mercado](/estadisticas-mercado/).",
                    "**Verifica el calendario de catalizadores:** fechas de earnings de NVDA/TSM/MU, ventas del día 10 de TSMC, vencimiento OpEx y actas FOMC.",
                    "**Calcula tu tamaño de posición exacto usando el ATR:** a mayor volatilidad del activo (por ejemplo SOXL vs SMH), menor cantidad de acciones.",
                    "**Asegura hardware estable para operar:** evita cortes en momentos críticos revisando [monitores y respaldo UPS en Amazon](/monitores-y-setup-para-traders/).",
                ]},
                {"type": "cta", "text": "¿Quieres contrastar este patrón cuantitativo con nuestras tablas históricas de 50 años de Wall Street? Pregunta al Analista IA."},
            ]
            quick = (
                "En los últimos 50 años de Nasdaq, **Noviembre cerró +37 / -13 (74.0 %, media +2.57 %)** frente a **Diciembre +31 / -19 (62.0 %, media +1.59 %)**; en el índice de chips **SOX**, Noviembre ganó **71.0 % (+4.63 %)** y Diciembre **61.3 % (+1.13 %)**."
                if is_nov_dec
                else f"La clave operativa de **{e['title'].split(':')[0]}** reside en unir probabilidades históricas verificables con **control estricto de riesgo por ATR (0.5 %–1 %)** y validación técnica sobre la tendencia del **Nasdaq (IXIC)** y del índice de semiconductores **SOX**."
            )

        save_article(e, {
            "metaDescription": f"Estudio cuantitativo y guía práctica sobre {e['title'][:85]}: estadísticas reales de Dow Jones, Nasdaq y SOX para traders.",
            "excerpt": f"Datos históricos multidecadales y reglas objetivas de ejecución sobre {e['title'].split(':')[0]} enfocadas en inversores y swing traders.",
            "quickAnswer": quick,
            "readingMinutes": 8,
            "imageSubject": f"financial trading workstation screen displaying statistical probability matrices and historical Nasdaq candlestick performance",
            "blocks": blocks,
            "faqs": [
                {"q": "¿Cómo se miden las probabilidades históricas en RadarSemis.com?", "a": "Calculamos el retorno entre el cierre anterior y el cierre final de cada mes, semana o evento sobre series reales de hasta 50 años en IXIC/SPX y 31–34 años en SOX/DJI."},
                {"q": "¿Cuál es la diferencia entre media y mediana en estadística bursátil?", "a": "La media aritmética puede verse arrastrada por un año extremo (como 2000 o 2008), mientras que la mediana muestra el retorno típico central que vivió el mercado en el 50 % de los años."},
                {"q": "¿Qué importancia tiene el tamaño de la muestra?", "a": "Cuantas más décadas o episodios independientes contenga una serie (idealmente >30 observaciones), más robusto es su valor orientativo frente al azar."},
                {"q": "¿Dónde encuentro libros recomendados sobre estacionalidad y trading cuantitativo?", "a": "En nuestro silo especializado de libros de bolsa y semiconductores en Amazon, donde analizamos obras como el Stock Trader's Almanac y Advances in Financial Machine Learning."},
            ],
            "sources": [
                {"label": "RadarSemis Quantitative Seasonality Database", "url": "https://radarsemis.com/estadisticas-mercado/"},
                {"label": "Stock Trader's Almanac Historical Methodology", "url": "https://stocktradersalmanac.com/"},
            ],
        }, by_pillar, all_paths)
        count += 1
    return count
