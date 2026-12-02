import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
  SITE_URL,
} from "@/lib/content";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";

export const metadata: Metadata = {
  title: "Divulgación de Afiliados de Amazon",
  description:
    "Transparencia sobre enlaces de afiliados de Amazon Estados Unidos (radarsemis.com-20) y Amazon España (radarsemis.com-21) en RadarSemis.com.",
  alternates: { canonical: `${SITE_URL}/divulgacion-de-afiliados/` },
};

export default function DivulgacionAfiliadosPage() {
  return (
    <SimplePage
      eyebrow="Transparencia Comercial"
      title="Divulgación de Afiliados de Amazon"
      subtitle="Cómo se sostiene económicamente RadarSemis.com sin cobrar suscripción a los lectores."
      crumb={{
        name: "Divulgación de Afiliados",
        href: "/divulgacion-de-afiliados/",
      }}
    >
      <h2>1. Identificación y programas suscritos</h2>
      <p>
        <strong>RadarSemis.com</strong>, portal titularidad de{" "}
        <strong>{LEGAL_OWNER}</strong> (domiciliado en{" "}
        <strong>{LEGAL_LOCATION}</strong> · correo{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), mantiene acceso
        abierto y gratuito a sus noticias diarias, estadísticas históricas y
        1,000 guías técnicas gracias a su participación oficial en el Programa
        de Afiliados de Amazon:
      </p>
      <ul>
        <li>
          <strong>Amazon Estados Unidos (Amazon.com):</strong> ID de rastreo{" "}
          <code>{AMAZON_TAG_US}</code>
        </li>
        <li>
          <strong>Amazon España (Amazon.es):</strong> ID de seguimiento{" "}
          <code>{AMAZON_TAG_ES}</code>
        </li>
      </ul>

      <h2>2. ¿Qué significa para ti como lector?</h2>
      <p>
        En calidad de Afiliado de Amazon, obtenemos ingresos por las compras
        adscritas que cumplen los requisitos aplicables. Cuando pulsas un botón
        hacia Amazon desde nuestras comparativas de hardware IA, setups de
        monitores o bibliografía financiera:
      </p>
      <ul>
        <li>
          <strong>El precio que pagas es exactamente el mismo:</strong> nunca
          existe recargo ni comisión añadida para el comprador.
        </li>
        <li>
          <strong>Compra 100 % gestionada por Amazon:</strong> el pago, envío
          Prime, garantía oficial y devoluciones se realizan directamente en la
          plataforma segura de Amazon.
        </li>
        <li>
          <strong>Criterio técnico primero:</strong> recomendamos únicamente
          componentes, periféricos y libros que aportan valor real al trabajo de
          análisis bursátil, programación cuantitativa o inferencia local de IA.
        </li>
      </ul>
    </SimplePage>
  );
}
