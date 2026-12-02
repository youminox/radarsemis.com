#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador Experto para Silos 7 a 12 (450 artículos transaccionales Amazon US/ES):
- tarjetas-graficas-ia-y-workstations (95)
- procesadores-cpus-y-mini-pcs (85)
- memorias-hbm-ddr5-y-almacenamiento-nvme (75)
- monitores-y-setup-para-traders (80)
- kits-fpga-edge-ai-y-laboratorio (55)
- libros-semiconductores-bolsa-y-quant (60)
"""
from silos.common import save_article

GPU_SPECS = {
    "5090": ("NVIDIA GeForce RTX 5090", "32 GB GDDR7 · Bus 512-bit · ~1,792 GB/s", "Blackwell + FP4/FP8 Tensor Cores CUDA", "Modelos 32B–70B cuantizados, fine-tuning LoRA rápido y PyTorch intenso"),
    "5080": ("NVIDIA GeForce RTX 5080", "16 GB GDDR7 · Bus 256-bit · ~960 GB/s", "Blackwell CUDA + Dual NVENC AV1", "Inferencia rápida de modelos 8B–14B/22B y estaciones de 4 monitores 4K"),
    "5070": ("NVIDIA GeForce RTX 5070 Ti", "16 GB GDDR7 · Bus 256-bit", "Blackwell con 16 GB VRAM", "Mejor equilibrio coste/VRAM para entrar en IA local seria y 4 pantallas"),
    "4090": ("NVIDIA GeForce RTX 4090", "24 GB GDDR6X · Bus 384-bit · 1,008 GB/s", "Ada Lovelace · 16,384 núcleos CUDA", "Referencia probada para modelos 32B Q4 y generación Flux/ComfyUI"),
    "4080": ("NVIDIA GeForce RTX 4080 Super", "16 GB GDDR6X · Bus 256-bit · 736 GB/s", "Ada Lovelace silenciosa (~320W TGP)", "Estaciones sobrias 24/7, RAG local y Ollama con muy baja acústica"),
    "4070-ti-super": ("NVIDIA GeForce RTX 4070 Ti Super", "16 GB GDDR6X · Bus 256-bit · 672 GB/s", "Ada Lovelace 16 GB accesible", "Punto dulce de acceso a los 16 GB de VRAM necesarios para IA útil"),
    "4060-ti": ("NVIDIA GeForce RTX 4060 Ti 16GB", "16 GB GDDR6 · Bus 128-bit · 288 GB/s", "Bajo consumo (~165W TGP) con 16 GB", "Principiantes en Ollama que priorizan que el modelo quepa en VRAM a bajo consumo"),
    "7900-xtx": ("AMD Radeon RX 7900 XTX", "24 GB GDDR6 · Bus 384-bit · 960 GB/s", "RDNA 3 con soporte ROCm / Vulkan en llama.cpp", "Gran capacidad de 24 GB VRAM por dólar en Linux o inferencia Vulkan"),
    "7900-xt": ("AMD Radeon RX 7900 XT", "20 GB GDDR6 · Bus 320-bit · 800 GB/s", "RDNA 3 20 GB VRAM", "Alternativa intermedia de VRAM amplia frente a tarjetas de 12 GB"),
    "4000-ada": ("NVIDIA RTX 4000 Ada", "20 GB GDDR6 ECC · 70W–130W", "Formato compacto / SFF con memoria ECC", "Workstations silenciosas 24/7 con drivers profesionales certificados"),
}

CPU_SPECS = {
    "9950x": ("AMD Ryzen 9 9950X", "16 núcleos / 32 hilos Zen 5 (TSMC 4nm)", "64 MB L3 + AVX-512 completo de 512 bits", "Cálculo Python/NumPy, Docker, compilación y multitarea bursátil extrema"),
    "9900x": ("AMD Ryzen 9 9900X", "12 núcleos / 24 hilos Zen 5", "120W TDP fácil de refrigerar por aire", "Estaciones silenciosas que no sacrifican potencia multi-hilo"),
    "9800x3d": ("AMD Ryzen 7 9800X3D", "8 núcleos / 16 hilos + 96 MB Caché L3 3D", "3D V-Cache optimizada térmicamente", "Cargas muy sensibles a latencia de caché y sistemas híbridos trabajo/ocio"),
    "9700x": ("AMD Ryzen 7 9700X", "8 núcleos / 16 hilos Zen 5 · 65W TDP", "Máxima eficiencia y frescura en socket AM5", "Terminales financieros de 2–4 pantallas con ventilación casi inaudible"),
    "285k": ("Intel Core Ultra 9 285K", "24 núcleos (8P + 16E) Arrow Lake", "Tiles TSMC + NPU integrada + Thunderbolt", "Flujos híbridos de edición, ofimática masiva y conectividad profesional"),
    "threadripper": ("AMD Ryzen Threadripper 7000", "24 a 64 núcleos · 48+ carriles PCIe 5.0", "Memoria DDR5 Quad-Channel ECC", "Estaciones multi-GPU (2x–4x RTX) con máximo ancho de banda PCIe"),
    "beelink": ("Beelink SER8 / SER9 Mini PC", "Ryzen 7/9 con 32 GB DDR5 y cámara de vapor", "Salidas HDMI 2.1 + DP 1.4 + USB4 (<34 dB)", "Escritorios minimalistas de trading con 3 monitores 4K y cero ruido"),
    "minisforum": ("Minisforum UM890 Pro / MS-01", "Ryzen 9 / Core Ultra con OCuLink o 10GbE", "Ampliable a 64 GB DDR5 y doble M.2", "Mini workstation con expansión eGPU o red empresarial ultrarrápida"),
    "mac-mini": ("Apple Mac mini M4 / M4 Pro", "Silicio Apple 3nm + Memoria Unificada", "Hasta 3 pantallas + Thunderbolt 4/5", "Usuarios del ecosistema macOS / TradingView que buscan silencio absoluto"),
}

MEM_SPECS = {
    "t705": ("Crucial T705 PCIe 5.0 NVMe", "Hasta 14,500 MB/s lectura · NAND Micron 232 capas", "Caché DRAM LPDDR4 dedicada + disipador", "Carga ultrarrápida de datasets financieros y checkpoints LLM"),
    "990-pro": ("Samsung 990 PRO PCIe 4.0 NVMe", "7,450 MB/s lectura · V-NAND Samsung + DRAM", "Controladora Pascal 8nm de alta eficiencia térmica", "Estándar de fiabilidad para sistema operativo y bases de datos diarias"),
    "sn850x": ("WD_BLACK SN850X NVMe", "7,300 MB/s lectura · Caché DRAM dedicada", "Baja latencia aleatoria QD1 y excelente consistencia", "Workstations de datos y bibliotecas cuantitativas"),
    "p41": ("SK Hynix Platinum P41 NVMe", "7,000 MB/s lectura · NAND 176 capas propia", "Consumo bajísimo ideal para laptops y Mini PCs", "Evita estrangulamiento térmico en espacios compactos"),
    "t500": ("Crucial T500 PCIe 4.0 NVMe", "Hasta 7,400 MB/s · PCB de una sola cara", "Muy fresco en ranuras M.2 sin disipador grande", "Ampliación limpia de portátiles y Mini PCs de trading"),
    "ddr5": ("Kits RAM DDR5 (64 GB / 96 GB)", "6000 MT/s CL30 con On-Die ECC", "Perfiles AMD EXPO e Intel XMP 3.0", "Decenas de gráficos en vivo + Docker + descarga parcial de modelos IA"),
    "nas": ("NAS Synology / UGREEN + Discos CMR", "2 a 4 bahías RAID 1/5 con 2.5GbE / 10GbE", "Discos WD Red Plus / Seagate IronWolf CMR", "Nube privada sin cuotas mensuales y respaldo 3-2-1 automatizado"),
}

SETUP_SPECS = {
    "49": ("Monitor Ultrawide 49\" Dual QHD (5120×1440)", "Equivale a dos monitores 27\" QHD sin bisel central", "Modo Picture-by-Picture (PBP) + curva 1800R/1000R", "Visualizar TradingView multi-temporalidad + Level 2 + noticias"),
    "ultrasharp": ("Dell UltraSharp 27\" / 32\" 4K IPS Black", "3840×2160 px · Contraste 2000:1 · Cero Burn-In", "Hub USB-C 90W + puerto Ethernet RJ45 integrado", "Lectura prolongada de 10-Ks, tablas numéricas y código 10h al día"),
    "dualup": ("LG DualUp 28\" (Formato 16:18 Vertical)", "2560×2880 px · Equivalente a dos 21.5\" apilados", "Brazo Ergo incluido + USB-C 90W", "Ideal junto a pantalla principal para cadena de opciones y feeds de noticias"),
    "ups": ("SAI / UPS Onda Sinusoidal Pura 1500VA", "1500 VA / 900–1000 W · Regulación AVR", "Compatible PFC Activo de fuentes modernas y Mac", "Evita perder luz e internet en plena apertura FOMC o earnings con órdenes vivas"),
    "stream-deck": ("Elgato Stream Deck MK.2 / XL", "15 o 32 teclas LCD personalizables por aplicación", "Perfiles automáticos para TradingView, Excel y Python", "Lanza tickers, temporalidades y calculadoras de posición en 1 toque"),
    "vesa": ("Brazo Articulado VESA Reforzado", "Pistón de gas o resorte mecánico para 9–20 kg", "Libera toda la superficie del escritorio y ajusta altura", "Mantiene postura cervical neutra con pantallas grandes o 49 pulgadas"),
}

LAB_SPECS = {
    "jetson": ("NVIDIA Jetson Orin Nano Super (8 GB)", "Hasta 67 TOPS INT8 · GPU Ampere + CPU ARM 6-Core", "7W a 25W · Ranuras M.2 NVMe y JetPack Ubuntu", "Aprender inferencia real TensorRT, visión YOLO y agentes Edge sin nube"),
    "raspberry": ("Raspberry Pi 5 + AI HAT+ (Hailo-8/8L)", "Procesador quad-core ARM + NPU Hailo de 13–26 TOPS", "Consumo <15W con soporte NVMe PCIe oficial", "Proyectos de automatización doméstica, telemetría y visión ligera"),
    "fpga": ("Placas FPGA (Digilent Basys 3 / Arty / Tang Nano)", "Lógica programable real en Verilog / SystemVerilog / VHDL", "Tablas LUT, flip-flops, bloques DSP y BRAM", "Entender cómo funciona el silicio por dentro y por qué HFT usa FPGAs"),
    "osciloscopio": ("Osciloscopio Digital 12-Bits (Rigol DHO804 / Siglent)", "Resolución vertical 12 bits (4,096 niveles) · 4 canales", "Puerto USB-C PD, pantalla táctil HDMI y decodificación serie", "Observar relojes digitales, buses SPI/I2C/UART y rizado eléctrico real"),
}

BOOK_PROFILES = {
    "chip-war": ("Chip War: The Fight for the World's Most Critical Technology", "Chris Miller", "Geopolítica e historia industrial de semiconductores", "Explica por qué TSMC, ASML, NVIDIA e Intel definen el equilibrio económico y militar del siglo XXI"),
    "nvidia-way": ("The NVIDIA Way: Jensen Huang and the Making of a Tech Giant", "Tae Kim", "Estrategia corporativa, cultura y arquitectura GPU", "Detalla cómo NVIDIA apostó por CUDA años antes de existir mercado comercial de IA"),
    "asml-way": ("Focus: The ASML Way", "Marc Hijink", "Historia interna del monopolio de litografía EUV", "Acceso directo a los ingenieros neerlandeses que lograron enfocar luz de 13.5nm"),
    "almanac": ("Stock Trader's Almanac (Edición Anual)", "Jeffrey A. Hirsch", "Estacionalidad estadística en Dow Jones, S&P 500 y Nasdaq", "Más de cinco décadas de tablas por mes, semana, OpEx, Santa Rally y ciclo presidencial"),
    "simons": ("The Man Who Solved the Market (Jim Simons)", "Gregory Zuckerman", "Finanzas cuantitativas y ventaja estadística real", "Cómo el fondo Medallion transformó series de datos y probabilidad en disciplina sistemática"),
    "murphy": ("Análisis Técnico de los Mercados Financieros", "John J. Murphy", "Acción del precio, volumen y relaciones intermercado", "Manual clásico de referencia CMT para estructurar soportes, medias móviles y rotación"),
    "prado": ("Advances in Financial Machine Learning", "Marcos López de Prado", "Ciencia de datos aplicada sin overfitting financiero", "Cómo evitar falsos descubrimientos en backtesting y etiquetar series temporales correctamente"),
    "paranoid": ("Only the Paranoid Survive", "Andy Grove", "Gestión estratégica ante puntos de inflexión tecnológica", "Lecciones directas del histórico CEO de Intel sobre cómo pivotar cuando cambia la industria"),
}


def find_spec(table_dict, slug, default_tuple):
    for k, val in table_dict.items():
        if k in slug:
            return val
    return default_tuple


def gen_silos_7_to_12(entries, by_pillar, all_paths):
    count = 0
    for e in entries:
        p = e["pillar"]
        slug = e["slug"]
        title = e["title"]

        if p == "tarjetas-graficas-ia-y-workstations":
            if e["isPillar"]:
                name, spec1, spec2, spec3 = ("Tarjetas Gráficas NVIDIA RTX y AMD Radeon para IA", "16 GB a 32 GB GDDR7 / GDDR6X", "Núcleos CUDA Tensor Cores / Bus 256–512 bit", "Inferencia local LLM, PyTorch, Ollama y 4 pantallas 4K")
            else:
                name, spec1, spec2, spec3 = find_spec(GPU_SPECS, slug, (title.split(":")[0], "16 GB–24 GB VRAM recomendada para IA", "Arquitectura CUDA Tensor Cores + 4 salidas vídeo", "Ejecución fluida de LLMs locales cuantizados y gráficos multi-monitor"))
            pillar_label = "Tarjetas Gráficas IA y Workstations"
            pillar_link = "/tarjetas-graficas-ia-y-workstations/"
            sub_ctx = "computación paralela, ancho de banda VRAM y compatibilidad con placas PCIe, fuentes ATX 3.1 y 4 pantallas 4K"
        elif p == "procesadores-cpus-y-mini-pcs":
            if e["isPillar"]:
                name, spec1, spec2, spec3 = ("Procesadores Ryzen 9 / Core Ultra y Mini PCs Workstation", "8 a 32 núcleos modernos + AVX-512", "Bajo consumo acústico y USB4 / DisplayPort triple", "Estaciones de trading silenciosas y cálculo Python")
            else:
                name, spec1, spec2, spec3 = find_spec(CPU_SPECS, slug, (title.split(":")[0], "Alta velocidad mononúcleo + multi-hilo moderno", "Soporte DDR5 Dual-Channel y múltiples salidas 4K", "Estabilidad continua en sesiones completas de mercado y contenedores"))
            pillar_label = "Procesadores CPUs y Mini PCs"
            pillar_link = "/procesadores-cpus-y-mini-pcs/"
            sub_ctx = "rendimiento mononúcleo (Single-Core IPC), instrucciones AVX-512, refrigeración silenciosa y salida simultánea para 3 o 4 monitores"
        elif p == "memorias-hbm-ddr5-y-almacenamiento-nvme":
            if e["isPillar"]:
                name, spec1, spec2, spec3 = ("Unidades SSD NVMe PCIe 5.0/4.0, RAM DDR5 y NAS", "7,000 a 14,500 MB/s · Kits 64 GB / 96 GB DDR5", "Caché DRAM dedicada + celdas 3D TLC de alta vida TBW", "Datasets tick-a-tick, cargas LLM y respaldo 3-2-1")
            else:
                name, spec1, spec2, spec3 = find_spec(MEM_SPECS, slug, (title.split(":")[0], "Celdas TLC / módulos DDR5 verificados (Micron / Hynix / Samsung)", "Baja latencia aleatoria y disipación térmica estable", "Integridad de datos en estaciones financieras e IA"))
            pillar_label = "Memorias DDR5 y Almacenamiento NVMe"
            pillar_link = "/memorias-hbm-ddr5-y-almacenamiento-nvme/"
            sub_ctx = "arquitectura NAND TLC frente a QLC, caché DRAM dedicada, durabilidad TBW, latencia real CL30 en DDR5 y seguridad ante apagones"
        elif p == "monitores-y-setup-para-traders":
            if e["isPillar"]:
                name, spec1, spec2, spec3 = ("Monitores Ultrawide 49\", 4K IPS Black y Protección SAI/UPS", "Paneles sin burn-in (5120×1440 / 4K UHD)", "Hub USB-C 90W + UPS onda sinusoidal pura 1500VA", "Ergonomía visual, macros rápidos y continuidad eléctrica")
            else:
                name, spec1, spec2, spec3 = find_spec(SETUP_SPECS, slug, (title.split(":")[0], "Ergonomía profesional de escritorio y nitidez de texto", "Protección ocular, conectividad USB-C/DisplayPort y redundancia", "Estaciones multi-pantalla estables para jornadas de Wall Street"))
            pillar_label = "Monitores y Setup para Traders"
            pillar_link = "/monitores-y-setup-para-traders/"
            sub_ctx = "ausencia de quemado estático (burn-in) en velas fijas, densidad PPI para leer balances, brazos VESA reforzados y respaldo eléctrico SAI"
        elif p == "kits-fpga-edge-ai-y-laboratorio":
            if e["isPillar"]:
                name, spec1, spec2, spec3 = ("Kits NVIDIA Jetson Orin, Placas FPGA y Osciloscopios", "67 TOPS Edge AI · Lógica Verilog/VHDL · 12-Bits", "Consumo 7W–25W con NVMe y decodificación digital", "Formación práctica en silicio, visión artificial y hardware HFT")
            else:
                name, spec1, spec2, spec3 = find_spec(LAB_SPECS, slug, (title.split(":")[0], "Hardware de desarrollo digital e instrumentación de precisión", "Soporte SDK oficial (JetPack / Vivado / Open-Source Yosys)", "Experimentación directa con arquitectura real de semiconductores"))
            pillar_label = "Kits FPGA, Edge AI y Laboratorio"
            pillar_link = "/kits-fpga-edge-ai-y-laboratorio/"
            sub_ctx = "aprendizaje práctico sobre circuitos lógicos programables, aceleración tensorial de bajo vatio e inspección real de señales"
        else:
            # libros-semiconductores-bolsa-y-quant
            if e["isPillar"]:
                b_title, b_author, b_focus, b_lesson = ("Biblioteca Esencial RadarSemis (Semiconductores, Bolsa y Quant)", "Chris Miller, Tae Kim, Jeffrey Hirsch, John Murphy y más", "Geopolítica del chip, estacionalidad y finanzas cuantitativas", "Lecturas accionables verificadas para elevar tu criterio técnico y bursátil")
            else:
                b_title, b_author, b_focus, b_lesson = find_spec(BOOK_PROFILES, slug, (title.split(":")[0], "Autores de referencia en semiconductores y mercados", "Metodología cuantitativa, análisis fundamental y psicología operativa", "Transformar teoría contrastada en reglas repetibles de cartera"))
            name, spec1, spec2, spec3 = (b_title, f"Autor / Enfoque: {b_author}", b_focus, b_lesson)
            pillar_label = "Libros de Semiconductores, Bolsa y Quant"
            pillar_link = "/libros-semiconductores-bolsa-y-quant/"
            sub_ctx = "lecciones aplicables a carteras tecnológicas, detección de puntos de inflexión cíclica y gestión probabilística sin ruido"

        if p == "libros-semiconductores-bolsa-y-quant":
            blocks = [
                {"type": "p", "text": f"Dentro de la formación seria para invertir en tecnología y operar índices con cabeza, **{name}** destaca como una pieza imprescindible en **{spec2.lower()}**. En un mercado saturado de vídeos breves sin rigor, dominar obras de fondo sobre {sub_ctx} aporta un margen de ventaja intelectual difícil de igualar."},
                {"type": "h2", "text": "Qué aporta realmente esta lectura frente a otros títulos comerciales"},
                {"type": "p", "text": f"El valor diferencial radica en cómo conecta la evidencia real con decisiones prácticas: **{spec3}**. Como explicamos en nuestro [catálogo pilar de biblioteca esencial en Amazon]({pillar_link}), conviene elegir ediciones completas (tapa dura para consulta frecuente en mesa, espiral en almanaques anuales o Kindle para subrayado digital)."},
                {
                    "type": "table",
                    "caption": f"Ficha editorial de referencia en Amazon (US / ES): {name}",
                    "headers": ["Criterio Editorial", "Detalle Clave", "Para Quién Aporta Más Valor"],
                    "rows": [
                        ["Obra / Referencia", name, "Edición física y/o digital verificable en Amazon"],
                        ["Autoría y Enfoque", spec1, "Rigor técnico, histórico o matemático contrastado"],
                        ["Eje Temático Central", spec2, "Aplicación directa al ecosistema chips o trading sistemático"],
                        ["Retorno Práctico", spec3, "Mejora la lectura de 10-Ks, ciclos o bitácora operativa"],
                    ],
                },
                {"type": "h2", "text": "Tres lecciones accionables para aplicar desde hoy"},
                {"type": "callout", "variant": "tip", "title": "Del papel a tu lista de seguimiento", "text": f"No leas pasivamente: al avanzar en **{name}**, subraya los indicadores adelantados, sesgos cognitivos o mecanismos de ventaja competitiva y anótalos en tu checklist antes de abrir nuevas posiciones en [empresas de semiconductores](/empresas-semiconductores/) o revisar el [laboratorio estadístico semanal](/estadisticas-mercado/)."},
                {"type": "h2", "text": "Cómo combinar esta obra con tu equipamiento y formación"},
                {"type": "ul", "items": [
                    "**Usa la selección Amazon de esta página:** comprueba la disponibilidad actual tanto en Amazon Estados Unidos (`radarsemis.com-20`) como en Amazon España (`radarsemis.com-21`).",
                    "**Conecta historia industrial con acciones reales:** tras comprender las dinámicas de fabricación o estacionalidad, contrasta datos vivos en [comparativas cara a cara](/comparativas-acciones-chips/).",
                    "**Construye tu rutina sin fatiga visual:** considera un atril o monitor 4K sin reflejos de [setup para traders](/monitores-y-setup-para-traders/) para largas sesiones de estudio.",
                ]},
                {"type": "cta", "text": "¿Buscas recomendaciones de lectura adaptadas a tu nivel actual (principiante, quant o analista de chips)? Pregunta al Analista IA."},
            ]
            quick = f"**{name}** ({spec1}) es una lectura de referencia en **{spec2.lower()}**: **{spec3}**. Disponible en edición física y digital a través de Amazon US y España."
        else:
            blocks = [
                {"type": "p", "text": f"Si operas en mercados o desarrollas modelos locales de inteligencia artificial, elegir correctamente **{name}** impacta directamente en la estabilidad y fluidez de tu escritorio diario. En RadarSemis evaluamos hardware enfocándonos exclusivamente en criterios técnicos verificables: **{sub_ctx}**, sin trucos publicitarios ni cifras infladas."},
                {"type": "h2", "text": "Especificaciones técnicas que realmente importan en uso profesional"},
                {"type": "p", "text": f"Al comparar alternativas en Amazon para **{title.split(':')[0]}**, conviene centrarse en la arquitectura interna de silicio y compatibilidad de interfaz antes que en la estética exterior. En el hub completo de [{pillar_label}]({pillar_link}) reunimos todas las configuraciones compatibles entre sí para evitar cuellos de botella ocultos."},
                {
                    "type": "table",
                    "caption": f"Especificaciones técnicas de referencia: {name}",
                    "headers": ["Parámetro Técnico", "Especificación Clave", "Por Qué Importa al Comprar en Amazon"],
                    "rows": [
                        ["Equipo / Categoría", name, "Disponible con envío Prime y garantía en Amazon US/ES"],
                        ["Capacidad / Núcleo", spec1, "Define el techo real de carga simultánea sin saturación"],
                        ["Arquitectura e Interfaz", spec2, "Asegura longevidad técnica y menor consumo por vatio"],
                        ["Escenario Óptimo", spec3, "Evita pagar por especificaciones innecesarias o quedarse corto"],
                    ],
                },
                {"type": "h2", "text": "Comprobaciones de compatibilidad antes de hacer tu pedido en Amazon"},
                {"type": "callout", "variant": "aviso", "title": "Verifica medidas, potencia eléctrica y cables certificados", "text": f"Antes de pulsar comprar en Amazon, confirma la **compatibilidad física y eléctrica completa**: dimensiones exactas en tu gabinete o escritorio, potencia real de fuente ATX 3.1 o respaldo **UPS de onda sinusoidal pura**, y cables DisplayPort/USB4 certificados VESA para evitar parpadeos o cuellos de botella."},
                {"type": "h2", "text": "Guía rápida de decisión según tu perfil operativo"},
                {"type": "ol", "items": [
                    "**Define tu carga prioritaria:** si combinas gráficos bursátiles multi-pantalla con inferencia LLM local, prioriza VRAM de 16 GB+ en GPU y 64 GB de RAM DDR5.",
                    "**Comprueba las tarjetas Amazon US (`radarsemis.com-20`) / ES (`radarsemis.com-21`) de esta guía:** cambia de tienda arriba si compras desde Estados Unidos, Latinoamérica o España.",
                    "**Equilibra todo el sistema sin eslabones débiles:** combina procesadores de [CPUs y Mini PCs](/procesadores-cpus-y-mini-pcs/) con discos NVMe de [almacenamiento y DDR5](/memorias-hbm-ddr5-y-almacenamiento-nvme/).",
                    "**Protege tu inversión eléctrica:** si tienes cortes de luz frecuentes, respalda siempre PC, monitores y router con un SAI adecuado de [setup de trading](/monitores-y-setup-para-traders/).",
                ]},
                {"type": "cta", "text": "¿Quieres confirmar si este componente es compatible con tu PC, Mini PC o número de monitores antes de comprarlo en Amazon? Pregunta al Analista IA."},
            ]
            quick = f"**{name}** destaca por **{spec1}** y **{spec2}**, siendo la opción recomendada para **{spec3.lower()}**. Verifica compatibilidad eléctrica y formato antes de pedir en Amazon.com o Amazon.es."

        save_article(e, {
            "metaDescription": f"Guía técnica en Amazon de {name}: especificaciones ({spec1[:55]}), compatibilidad real y cómo elegir sin cuellos de botella.",
            "excerpt": f"Análisis objetivo de {title}: especificaciones clave, compatibilidad de estación de trabajo e integración en setups de trading e IA local.",
            "quickAnswer": quick,
            "readingMinutes": 8,
            "imageSubject": f"authentic studio hardware editorial photograph highlighting {name} ({spec1[:60]}) in a precision trading and AI workstation",
            "blocks": blocks,
            "faqs": [
                {"q": f"¿Qué especificaciones debo revisar primero al buscar {name} en Amazon?", "a": f"Céntrate en {spec1} junto con {spec2}, validando que encajen con tu fuente de alimentación, puertos de vídeo o espacio de escritorio."},
                {"q": "¿Puedo ver opciones disponibles tanto en Amazon EE. UU. como en Amazon España?", "a": "Sí. Nuestras cajas de selección Amazon incorporan un conmutador directo entre Amazon.com (Estados Unidos) y Amazon.es (España)."},
                {"q": "¿Cuál es el error más común al armar una estación de trading o IA local?", "a": "Crear cuellos de botella: comprar una GPU potente con poca memoria RAM del sistema, usar cables DisplayPort sin certificar o descuidar un SAI/UPS ante apagones."},
                {"q": "¿Qué relación tiene este hardware con las empresas analizadas en RadarSemis?", "a": "Cada componente utiliza el silicio diseñado y fabricado por NVIDIA, AMD, TSMC, Micron, Samsung, SK Hynix e Intel que cubrimos diariamente en nuestra sección bursátil."},
            ],
            "sources": [
                {"label": "Documentación Técnica de Fabricantes (JEDEC / VESA / PCI-SIG)", "url": "https://www.jedec.org/"},
                {"label": "Amazon Official Store Specifications", "url": "https://www.amazon.com/"},
            ],
        }, by_pillar, all_paths)
        count += 1
    return count
