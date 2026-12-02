export const AMAZON_TAG_US = "radarsemis.com-20";
export const AMAZON_TAG_ES = "radarsemis.com-21";

export type AmazonStoreRegion = "US" | "ES";

export type AmazonCategoryType =
  | "books-quant"
  | "trading-setup"
  | "gpu-ai"
  | "cpu-minipc"
  | "memory-storage"
  | "edge-fpga";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: AmazonCategoryType;
  specs?: {
    architecture: string;
    keyMetric: string;
    idealProfile: string;
    compatibility: string;
  };
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const saved = window.localStorage.getItem("rs_amazon_region");
    if (saved === "US" || saved === "ES") return saved;
  } catch {
    // ignore
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  CHIP_WAR_BOOK: {
    id: "chip-war-chris-miller",
    badge: "📚 #1 Lectura Obligatoria en Semiconductores y Geopolítica",
    title: "Chip War: The Fight for the World's Most Critical Technology — Chris Miller",
    subtitle:
      "El libro de cabecera en Wall Street para comprender por qué TSMC, ASML, NVIDIA, ARM y los cuellos de botella de litografía EUV definen la economía mundial.",
    features: [
      "Explica desde el nacimiento del transistor en Fairchild e Intel hasta el monopolio EUV de ASML en Países Bajos",
      "Desglosa el modelo foundry de Morris Chang en TSMC y el riesgo geopolítico del Estrecho de Taiwán",
      "Disponible en edición tapa dura, bolsillo, Kindle y traducción al español (La guerra de los chips)",
    ],
    categoryType: "books-quant",
    specs: {
      architecture: "Historia Industrial & Tesis de Inversión",
      keyMetric: "Financial Times Business Book of the Year",
      idealProfile: "Inversores de NVDA, TSM, ASML, AMD y SOXX",
      compatibility: "Físico / Tapa Dura / Kindle en Amazon",
    },
    queryUS: "Chip War Chris Miller The Fight for the Worlds Most Critical Technology",
    queryES: "La guerra de los chips Chris Miller libro",
    ctaLabel: "Ver Libro Chip War en Amazon",
  },
  STOCK_TRADERS_ALMANAC: {
    id: "stock-traders-almanac",
    badge: "📊 Referencia Histórica #1 en Estacionalidad (Dow, S&P 500 y Nasdaq)",
    title: "Stock Trader's Almanac — Jeffrey A. Hirsch (Edición Anual Wall Street)",
    subtitle:
      "La fuente cuantitativa clásica con más de cinco décadas de patrones semanales, mensuales, ciclos presidenciales de EE. UU., semanas OpEx y Rally de Santa Claus.",
    features: [
      "Tablas históricas verificadas mes a mes y semana a semana para Dow Jones, S&P 500 y Nasdaq",
      "Calendario operativo diario con reuniones FOMC, vencimientos de opciones (Triple Witching) e indicadores de Enero",
      "Encuadernación espiral plana pensada para tener abierta junto al monitor de trading todo el año",
    ],
    categoryType: "books-quant",
    specs: {
      architecture: "Estadística Cuantitativa & Estacionalidad",
      keyMetric: "+55 Años de Series Históricas Bursátiles",
      idealProfile: "Swing Traders, Operadores de Índices y Opciones",
      compatibility: "Edición Espiral de Escritorio / Kindle",
    },
    queryUS: "Stock Traders Almanac Jeffrey Hirsch",
    queryES: "Stock Traders Almanac Jeffrey Hirsch",
    ctaLabel: "Ver Stock Trader's Almanac en Amazon",
  },
  JIM_SIMONS_QUANT_BOOK: {
    id: "jim-simons-man-who-solved-market",
    badge: "🧮 Clásico de Trading Cuantitativo y Probabilidad Estadística",
    title: "The Man Who Solved the Market: How Jim Simons Launched the Quant Revolution — Gregory Zuckerman",
    subtitle:
      "Cómo Renaissance Technologies y el fondo Medallion transformaron las anomalías estadísticas y las series de datos en la máquina más rentable de la historia bursátil.",
    features: [
      "Lecciones reales sobre ventaja estadística (edge), tamaño de muestra y disciplina algorítmica sin emociones",
      "Ideal para inversores que operan probabilidades históricas en el Nasdaq y sector tecnológico",
      "Lectura ágil respaldada por entrevistas directas a matemáticos e ingenieros del fondo",
    ],
    categoryType: "books-quant",
    specs: {
      architecture: "Finanzas Cuantitativas & Psicotrading",
      keyMetric: "Historia Real del Fondo Medallion",
      idealProfile: "Traders Sistemáticos e Inversores Tech",
      compatibility: "Tapa Dura / Bolsillo / Español e Inglés",
    },
    queryUS: "The Man Who Solved the Market Jim Simons Gregory Zuckerman",
    queryES: "El hombre que resolvio el mercado Jim Simons Gregory Zuckerman",
    ctaLabel: "Ver Libro de Jim Simons en Amazon",
  },
  MURPHY_TECHNICAL_ANALYSIS: {
    id: "john-murphy-technical-analysis",
    badge: "📈 Manual Definitivo de Gráficos, Tendencias y Volumen",
    title: "Technical Analysis of the Financial Markets — John J. Murphy",
    subtitle:
      "El tratado estándar de los analistas CMT para leer estructuras de precio, medias móviles, divergencias RSI, volumen institucional y rotación sectorial en ETFs como SMH y SOXX.",
    features: [
      "Cubre desde soportes, resistencias y gaps de earnings hasta relaciones intermercado (bonos vs acciones)",
      "Indispensable para sincronizar entradas técnicas en acciones volátiles de semiconductores",
      "Más de 400 gráficos explicados paso a paso sin jerga innecesaria",
    ],
    categoryType: "books-quant",
    specs: {
      architecture: "Acción del Precio & Intermercado",
      keyMetric: "Texto Base de Certificación CMT",
      idealProfile: "Traders Técnicos de Acciones y ETFs",
      compatibility: "Edición Completa Ilustrada en Amazon",
    },
    queryUS: "Technical Analysis of the Financial Markets John J Murphy",
    queryES: "Analisis tecnico de los mercados financieros John J Murphy",
    ctaLabel: "Ver Libro de John Murphy en Amazon",
  },
  SAMSUNG_ODYSSEY_G9_49: {
    id: "samsung-odyssey-g9-49-trading",
    badge: "🖥️ #1 Monitor Ultrawide 49\" para Traders (2×27\" QHD Sin Marcos)",
    title: "Samsung 49\" Odyssey G9 / ViewFinity S9 Dual QHD (5120×1440 · Picture-by-Picture)",
    subtitle:
      "Sustituye dos monitores de 27 pulgadas por un lienzo panorámico 32:9 continuo: mantén TradingView multi-temporalidad, lista del SOX, noticias en vivo y cadena de opciones a la vista.",
    features: [
      "Resolución Dual QHD (5120 × 1440 píxeles) con nitidez impecable para leer velas, tickers y tablas financieras",
      "Modo PBP (Picture-by-Picture) que permite conectar 2 PCs o un Mini PC + MacBook en la misma pantalla",
      "Curvatura ergonómica que reduce giros cervicales durante sesiones completas de Wall Street",
    ],
    categoryType: "trading-setup",
    specs: {
      architecture: "Panel Panorámico 32:9 Dual QHD",
      keyMetric: "5120 × 1440 px · Equivale a 2 Monitores 27\"",
      idealProfile: "Day Traders, Swing Traders y Analistas Quant",
      compatibility: "DisplayPort 1.4 + HDMI 2.1 + Soporte VESA",
    },
    queryUS: "Samsung 49 inch Ultrawide Dual QHD Monitor 5120x1440",
    queryES: "Samsung monitor ultrawide 49 pulgadas 5120x1440",
    ctaLabel: "Ver Monitor Ultrawide 49\" en Amazon",
  },
  DELL_ULTRASHARP_4K_TRADING: {
    id: "dell-ultrasharp-32-4k-hub",
    badge: "✨ Mejor Nitidez de Texto y Tablas 10-K · Panel IPS Black + USB‑C 90W",
    title: "Dell UltraSharp 27\" / 32\" 4K UHD IPS Black Thunderbolt/USB‑C Hub Monitor",
    subtitle:
      "Sin riesgo de quemado estático (burn-in) al dejar gráficos bursátiles fijos 10 horas al día, con contraste 2000:1 IPS Black, puerto RJ45 Ethernet integrado y un solo cable USB‑C.",
    features: [
      "Tecnología IPS Black con negros profundos y texto ultranítido libre de parpadeo (ComfortView Plus)",
      "Hub completo integrado: carga tu laptop a 90W, conecta red cableada Gigabit y periféricos por un solo cable",
      "Soporte ergonómico regulable en altura, giro y modo vertical (pivot 90°) para leer SEC Filings y código",
    ],
    categoryType: "trading-setup",
    specs: {
      architecture: "IPS Black 4K UHD (3840 × 2160)",
      keyMetric: "0% Riesgo Burn-In · Hub USB-C 90W + RJ45",
      idealProfile: "Inversores Fundamentales y Estaciones Multi-Monitor",
      compatibility: "Windows, macOS y Linux Plug & Play",
    },
    queryUS: "Dell UltraSharp 27 32 4K USB-C Hub Monitor IPS Black",
    queryES: "Dell UltraSharp monitor 4K IPS Black USB-C 90W",
    ctaLabel: "Ver Monitor Dell UltraSharp 4K en Amazon",
  },
  CYBERPOWER_UPS_1500VA: {
    id: "cyberpower-ups-1500va",
    badge: "🔋 Seguro de Vida del Trader: UPS / SAI 1500VA Onda Sinusoidal Pura",
    title: "CyberPower CP1500PFCLCD / APC Back-UPS Pro 1500VA Sinewave Battery Backup",
    subtitle:
      "Un microcorte eléctrico en plena publicación de la Fed o de resultados de NVIDIA puede dejarte sin internet ni pantallas con una orden abierta. Este UPS mantiene vivo tu PC y tu router.",
    features: [
      "1500VA / 1000W con onda sinusoidal pura (PFC Activo) totalmente compatible con fuentes modernas ATX 3.1 y Mac",
      "Pantalla LCD frontal en color con autonomía restante en minutos, carga en vatios y regulación automática AVR",
      "12 tomas protegidas contra sobretensiones + puertos USB de carga de emergencia",
    ],
    categoryType: "trading-setup",
    specs: {
      architecture: "UPS / SAI PFC Sinewave + Regulador AVR",
      keyMetric: "1500 VA / 1000 W · Conmutación < 4 ms",
      idealProfile: "Todo Trader Activo y Workstation de IA",
      compatibility: "PC + 2 Monitores + Router Fibra Óptica",
    },
    queryUS: "CyberPower CP1500PFCLCD PFC Sinewave UPS System 1500VA 1000W",
    queryES: "CyberPower SAI UPS 1500VA onda sinusoidal pura LCD",
    ctaLabel: "Ver Respaldo Eléctrico UPS 1500VA en Amazon",
  },
  ELGATO_STREAM_DECK_TRADING: {
    id: "elgato-stream-deck-mk2",
    badge: "⌨️ Productividad en Mesa de Operaciones · 15 Teclas LCD",
    title: "Elgato Stream Deck MK.2 — Controlador de Atajos con 15 Teclas LCD Personalizables",
    subtitle:
      "Configura botones visuales directos para cambiar marcos temporales en TradingView, abrir cotizaciones de NVDA/TSM/ASML/SOXX, capturar gráficos de bitácora y lanzar scripts.",
    features: [
      "15 teclas LCD físicas totalmente personalizables con iconos de tickers, índices y macros de teclado",
      "Perfiles automáticos que cambian de botonera al pasar de TradingView a Excel, Python o Bloomberg",
      "Soporte antideslizante en ángulo de 45 grados y cable USB‑C desmontable",
    ],
    categoryType: "trading-setup",
    specs: {
      architecture: "Matriz Táctil Óptica de 15 Macros",
      keyMetric: "Ejecución en 1 Clic · Múltiples Páginas/Carpetas",
      idealProfile: "Day Traders y Analistas Técnicos",
      compatibility: "Windows 10/11 y macOS",
    },
    queryUS: "Elgato Stream Deck MK.2 15 customizable LCD keys",
    queryES: "Elgato Stream Deck MK.2 15 teclas LCD",
    ctaLabel: "Ver Elgato Stream Deck en Amazon",
  },
  NVIDIA_RTX_AI_GPU: {
    id: "nvidia-rtx-workstation-gpu",
    badge: "⚡ Arquitectura NVIDIA CUDA & Tensor Cores · IA Local y Quant",
    title: "NVIDIA GeForce RTX 5080 / RTX 4080 Super / RTX 4070 Ti Super (16GB GDDR7/GDDR6X)",
    subtitle:
      "El ecosistema CUDA que impulsa el foso defensivo de NVIDIA en centros de datos llevado a tu estación de trabajo para ejecutar LLMs locales, PyTorch y hasta 4 pantallas 4K.",
    features: [
      "16 GB de memoria VRAM de alto ancho de banda ideal para cuantización de modelos locales (Llama, DeepSeek, Qwen)",
      "Núcleos Tensor de última generación para inferencia acelerada, backtesting matricial y renderizado",
      "4 salidas de vídeo nativas (3× DisplayPort + 1× HDMI 2.1a) con decodificación AV1 por hardware",
    ],
    categoryType: "gpu-ai",
    specs: {
      architecture: "NVIDIA Blackwell / Ada Lovelace (TSMC)",
      keyMetric: "16 GB VRAM · Ecosistema Nativo CUDA",
      idealProfile: "Desarrolladores IA, Quants y Estaciones 4x4K",
      compatibility: "PCIe 4.0 / 5.0 x16 · Fuente 750W–850W ATX 3.1",
    },
    queryUS: "NVIDIA GeForce RTX 5080 RTX 4080 Super 16GB graphics card",
    queryES: "tarjeta grafica NVIDIA GeForce RTX 16GB GDDR6X GDDR7",
    ctaLabel: "Ver GPUs NVIDIA RTX 16GB en Amazon",
  },
  AMD_RYZEN_9_CPU: {
    id: "amd-ryzen-9-cpu",
    badge: "🔬 Silicio Chiplets Zen 5 en TSMC 4nm · Eficiencia Extrema",
    title: "AMD Ryzen 9 9950X / 9900X / 9800X3D Procesador Desbloqueado AM5",
    subtitle:
      "El ejemplo vivo del éxito de la arquitectura de chiplets de AMD fabricada por TSMC: hasta 16 núcleos y 32 hilos con instrucciones AVX‑512 nativas para cálculo financiero e IA.",
    features: [
      "Diseño modular CCD en nodo de 4nm de TSMC con eficiencia energética líder por vatio",
      "Soporte completo de instrucciones AVX‑512 de 512 bits para simulaciones Monte Carlo, Python/NumPy y compilación",
      "Plataforma longeva Socket AM5 con soporte para memoria DDR5 y carriles PCIe 5.0",
    ],
    categoryType: "cpu-minipc",
    specs: {
      architecture: "AMD Zen 5 Chiplets (TSMC N4P) · AM5",
      keyMetric: "Hasta 16 Núcleos / 32 Hilos + AVX-512",
      idealProfile: "Workstations Cuantitativas, IA y Multitarea",
      compatibility: "Placas Base B650 / X670E / X870E + DDR5",
    },
    queryUS: "AMD Ryzen 9 9950X 9900X 9800X3D Desktop Processor AM5",
    queryES: "procesador AMD Ryzen 9 9950X 9900X 9800X3D AM5",
    ctaLabel: "Ver Procesadores AMD Ryzen 9 en Amazon",
  },
  TRADING_MINI_PC_RYZEN: {
    id: "beelink-minisforum-trading-minipc",
    badge: "💼 Mejor Terminal Compacto Silencioso para 3–4 Monitores 4K",
    title: "Beelink SER8 / Minisforum UM890 Pro Mini PC (AMD Ryzen 7/9 · 32GB DDR5 · 1TB NVMe)",
    subtitle:
      "¿Quieres una estación de trading dedicada, rapidísima y 100 % silenciosa que quepa en la palma de la mano? Mueve de 3 a 4 pantallas 4K a la vez consumiendo menos de 65W.",
    features: [
      "32 GB de memoria RAM DDR5 en doble canal + SSD NVMe PCIe 4.0 de 1 TB ampliables",
      "Salidas simultáneas USB4 (40 Gbps), DisplayPort 1.4 y HDMI 2.1 para escritorios multi-pantalla",
      "Cámara de vapor ultrasilenciosa (~32 dB) y doble puerto de red 2.5GbE para latencia mínima",
    ],
    categoryType: "cpu-minipc",
    specs: {
      architecture: "APU AMD Ryzen Zen 4 + Radeon 780M (TSMC 4nm)",
      keyMetric: "32 GB DDR5 + 1 TB NVMe · Salida Triple/Cuádruple 4K",
      idealProfile: "Escritorios Limpios de Trading Bursátil",
      compatibility: "Windows 11 Pro / Linux · Montaje VESA incluido",
    },
    queryUS: "Beelink SER8 Minisforum Ryzen 32GB DDR5 1TB Mini PC Triple Display",
    queryES: "Beelink SER8 Minisforum Mini PC Ryzen 32GB DDR5 1TB",
    ctaLabel: "Ver Terminal Mini PC 32GB DDR5 en Amazon",
  },
  CRUCIAL_T705_GEN5_SSD: {
    id: "crucial-t705-nvme-ssd",
    badge: "💾 Ingeniería Micron NAND 232‑Capas · Hasta 14,500 MB/s PCIe 5.0",
    title: "Crucial T705 2TB PCIe Gen5 NVMe M.2 SSD / Samsung 990 PRO 2TB–4TB",
    subtitle:
      "Tecnología NAND 3D fabricada directamente por Micron (MU) y Samsung: carga datasets históricos de millones de velas y pesos de modelos LLM en fracciones de segundo.",
    features: [
      "Lecturas secuenciales de hasta 14,500 MB/s (Crucial Gen5) o 7,450 MB/s ultraeficientes (Samsung 990 PRO Gen4)",
      "Caché DRAM dedicada para mantener latencias mínimas bajo escritura intensiva de bases de datos",
      "Disponible con y sin disipador térmico de aluminio y cobre",
    ],
    categoryType: "memory-storage",
    specs: {
      architecture: "Micron 232-Layer TLC NAND / Samsung V-NAND",
      keyMetric: "Hasta 14,500 MB/s · Caché LPDDR4/DDR4 Dedicada",
      idealProfile: "Workstations IA, Backtesting y Almacenamiento Crítico",
      compatibility: "Ranura M.2 2280 PCIe 5.0 / retrocompatible PCIe 4.0",
    },
    queryUS: "Crucial T705 2TB PCIe Gen5 NVMe M.2 SSD Samsung 990 PRO",
    queryES: "Crucial T705 2TB Samsung 990 PRO 2TB NVMe SSD",
    ctaLabel: "Ver SSDs NVMe Micron Crucial & Samsung en Amazon",
  },
  CORSAIR_DDR5_64GB_KIT: {
    id: "corsair-crucial-64gb-ddr5",
    badge: "🧠 Kit Memoria 64GB DDR5 (2×32GB) · Multitarea Bursátil e IA",
    title: "Crucial Pro / Corsair Vengeance 64GB Kit (2×32GB) DDR5‑6000 / 5600 CL30",
    subtitle:
      "Ejecuta decenas de pestañas con gráficos en vivo, contenedores Docker, máquinas virtuales y modelos cuantitativos sin paginación a disco.",
    features: [
      "Chips DRAM seleccionados (SK Hynix / Micron) con perfiles AMD EXPO e Intel XMP 3.0 en un clic",
      "ECC On-Die integrado en el estándar DDR5 para mayor integridad de datos en cálculos prolongados",
      "Disipador de aluminio de bajo perfil compatible con cualquier cooler por aire o líquido",
    ],
    categoryType: "memory-storage",
    specs: {
      architecture: "DRAM DDR5 Dual-Channel con On-Die ECC",
      keyMetric: "64 GB (2×32 GB) · 5600–6000 MT/s",
      idealProfile: "Analistas de Datos, Desarrolladores y Traders Pro",
      compatibility: "Plataformas AMD AM5 e Intel LGA1700/1851",
    },
    queryUS: "Crucial Pro Corsair Vengeance 64GB 2x32GB DDR5 6000MHz RAM",
    queryES: "memoria RAM 64GB 2x32GB DDR5 6000MHz Corsair Crucial",
    ctaLabel: "Ver Kits 64GB DDR5 en Amazon",
  },
  JETSON_ORIN_NANO_SUPER: {
    id: "jetson-orin-nano-kit",
    badge: "🤖 Laboratorio Oficial NVIDIA Edge AI · 67 TOPS en 25W",
    title: "NVIDIA Jetson Orin Nano Super Developer Kit (8GB · GPU Ampere + ARM Cortex)",
    subtitle:
      "La plataforma oficial de desarrollo de NVIDIA para experimentar de primera mano con inferencia Edge AI, visión artificial, robótica y optimización TensorRT.",
    features: [
      "GPU arquitectura NVIDIA Ampere con 1024 núcleos CUDA y 32 Tensor Cores de tercera generación",
      "Ejecuta modelos de visión, agentes locales y pipelines de inferencia con consumo ultrabajo (7W–25W)",
      "Ranuras M.2 NVMe, DisplayPort, GPIO y soporte oficial JetPack SDK sobre Ubuntu Linux",
    ],
    categoryType: "edge-fpga",
    specs: {
      architecture: "SoC NVIDIA Orin (GPU Ampere + CPU ARM 6-Core)",
      keyMetric: "Hasta 67 TOPS INT8 · 8 GB Memoria Unificada",
      idealProfile: "Ingenieros, Estudiantes e Inversores Curiosos en IA",
      compatibility: "JetPack SDK · CUDA · TensorRT · PyTorch",
    },
    queryUS: "NVIDIA Jetson Orin Nano Super Developer Kit 8GB",
    queryES: "NVIDIA Jetson Orin Nano Developer Kit 8GB",
    ctaLabel: "Ver NVIDIA Jetson Orin Nano en Amazon",
  },
};

export function getProductsByIds(ids: string[]): AmazonProductRecommendation[] {
  const byId = new Map<string, AmazonProductRecommendation>();
  for (const p of Object.values(CATALOG)) {
    byId.set(p.id, p);
  }
  const found = ids.map((id) => byId.get(id)).filter(Boolean) as AmazonProductRecommendation[];
  if (found.length >= 2) return found;
  return [CATALOG.CHIP_WAR_BOOK, CATALOG.SAMSUNG_ODYSSEY_G9_49];
}

export function getContextualAmazonProducts(
  pillar: string,
  slug = "",
  title = ""
): AmazonProductRecommendation[] {
  const text = `${pillar} ${slug} ${title}`.toLowerCase();

  if (pillar === "tarjetas-graficas-ia-y-workstations" || /rtx|gpu|cuda|grafica|vram/.test(text)) {
    return [CATALOG.NVIDIA_RTX_AI_GPU, CATALOG.CORSAIR_DDR5_64GB_KIT, CATALOG.CYBERPOWER_UPS_1500VA];
  }
  if (pillar === "procesadores-cpus-y-mini-pcs" || /ryzen|threadripper|core-ultra|mini-pc|cpu/.test(text)) {
    return [CATALOG.AMD_RYZEN_9_CPU, CATALOG.TRADING_MINI_PC_RYZEN, CATALOG.CRUCIAL_T705_GEN5_SSD];
  }
  if (pillar === "memorias-hbm-ddr5-y-almacenamiento-nvme" || /hbm|ddr5|nvme|ssd|micron|nand|dram/.test(text)) {
    return [CATALOG.CRUCIAL_T705_GEN5_SSD, CATALOG.CORSAIR_DDR5_64GB_KIT, CATALOG.CHIP_WAR_BOOK];
  }
  if (pillar === "monitores-y-setup-para-traders" || /monitor|ultrawide|ups|sai|stream-deck|setup/.test(text)) {
    return [CATALOG.SAMSUNG_ODYSSEY_G9_49, CATALOG.DELL_ULTRASHARP_4K_TRADING, CATALOG.CYBERPOWER_UPS_1500VA];
  }
  if (pillar === "kits-fpga-edge-ai-y-laboratorio" || /fpga|jetson|osciloscopio|edge-ai|raspberry/.test(text)) {
    return [CATALOG.JETSON_ORIN_NANO_SUPER, CATALOG.CHIP_WAR_BOOK, CATALOG.CRUCIAL_T705_GEN5_SSD];
  }
  if (pillar === "trading-y-estacionalidad-bursatil" || /estacionalidad|diciembre|noviembre|nasdaq|dow|opex|santa/.test(text)) {
    return [CATALOG.STOCK_TRADERS_ALMANAC, CATALOG.JIM_SIMONS_QUANT_BOOK, CATALOG.ELGATO_STREAM_DECK_TRADING];
  }
  if (pillar === "libros-semiconductores-bolsa-y-quant") {
    return [CATALOG.CHIP_WAR_BOOK, CATALOG.STOCK_TRADERS_ALMANAC, CATALOG.JIM_SIMONS_QUANT_BOOK, CATALOG.MURPHY_TECHNICAL_ANALYSIS];
  }
  if (pillar === "etfs-e-indices-semiconductores" || /soxx|smh|sox|etf/.test(text)) {
    return [CATALOG.STOCK_TRADERS_ALMANAC, CATALOG.MURPHY_TECHNICAL_ANALYSIS, CATALOG.SAMSUNG_ODYSSEY_G9_49];
  }
  return [CATALOG.CHIP_WAR_BOOK, CATALOG.STOCK_TRADERS_ALMANAC, CATALOG.TRADING_MINI_PC_RYZEN];
}
