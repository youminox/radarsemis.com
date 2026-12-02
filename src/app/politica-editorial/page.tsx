import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
  SITE_URL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Política Editorial y Metodología Cuantitativa",
  description:
    "Criterios editoriales, verificación de datos de semiconductores y metodología de series históricas bursátiles en RadarSemis.com.",
  alternates: { canonical: `${SITE_URL}/politica-editorial/` },
};

export default function PoliticaEditorialPage() {
  return (
    <SimplePage
      eyebrow="Rigor y Metodología"
      title="Política Editorial"
      subtitle="Cómo investigamos empresas de chips, calculamos estadísticas históricas de bolsa y evaluamos hardware."
      crumb={{ name: "Política Editorial", href: "/politica-editorial/" }}
    >
      <h2>1. Dirección y responsabilidad editorial</h2>
      <p>
        <strong>RadarSemis.com</strong> está dirigido y editado por{" "}
        <strong>{LEGAL_OWNER}</strong>, domiciliado en{" "}
        <strong>{LEGAL_LOCATION}</strong> (contacto:{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>). Nuestra misión es
        ofrecer en idioma español el nivel de profundidad técnica e industrial
        que exigen los traders e inversores del sector de semiconductores.
      </p>

      <h2>2. Fuentes primarias en análisis de semiconductores</h2>
      <p>
        Nuestras guías de empresas, cadena de suministro y comparativas se
        estructuran a partir de:
      </p>
      <ul>
        <li>
          Informes anuales y trimestrales oficiales ante la SEC (formularios{" "}
          <code>10-K</code>, <code>10-Q</code> y <code>20-F</code> para emisores
          internacionales como TSMC y ASML).
        </li>
        <li>
          Documentación técnica de arquitecturas de nodos lógicos (GAAFET,
          FinFET), empaquetado avanzado (CoWoS, SoIC, Foveros), estándares JEDEC
          (DDR5, HBM3E/HBM4) y hojas de especificaciones de fabricantes.
        </li>
        <li>
          Metodologías públicas de índices y gestoras de ETFs (Nasdaq PHLX
          Semiconductor SOX, VanEck SMH, iShares SOXX, SPDR XSD).
        </li>
      </ul>

      <h2>3. Metodología de estacionalidad bursátil</h2>
      <p>
        En nuestra sección de estadísticas semanales y mensuales analizamos
        series históricas reales de precios de cierre ajustados de{" "}
        <strong>Nasdaq Composite (IXIC)</strong>, <strong>S&amp;P 500 (SPX)</strong>,{" "}
        <strong>Dow Jones Industrial Average (DJI)</strong> y{" "}
        <strong>PHLX Semiconductor (SOX)</strong>. Siempre mostramos de forma
        transparente el tamaño de muestra (años u ocasiones evaluadas), el
        conteo exacto de cierres positivos frente a negativos, la tasa de
        acierto histórica y los extremos registrados, advirtiendo que la
        estacionalidad es una herramienta de contexto probabilístico y nunca una
        garantía futura.
      </p>

      <h2>4. Independencia en recomendaciones de hardware y libros</h2>
      <p>
        La selección de monitores para trading, GPUs NVIDIA/AMD, procesadores,
        Mini PCs, almacenamiento NVMe y libros cuantitativos responde a
        especificaciones medibles (resolución, panel libre de burn-in, VRAM,
        ancho de banda, onda sinusoidal en UPS). Los enlaces de afiliado a
        Amazon financian el mantenimiento del portal sin alterar nuestras
        conclusiones técnicas.
      </p>
    </SimplePage>
  );
}
