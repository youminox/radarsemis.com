import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import OpenChatButton from "@/components/OpenChatButton";
import {
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
  SITE_URL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Contacto Editorial · RadarSemis.com",
  description:
    "Datos de contacto directo con CARLOS EDEN LINGAN BORJA (Lima, Perú · info@charlielingan.com) y asistencia en línea en RadarSemis.com.",
  alternates: { canonical: `${SITE_URL}/contacto/` },
};

export default function ContactoPage() {
  return (
    <SimplePage
      eyebrow="Atención al Lector"
      title="Contacto Editorial"
      subtitle="Comunícate directamente con la dirección de RadarSemis.com o utiliza nuestro Analista IA en línea."
      crumb={{ name: "Contacto", href: "/contacto/" }}
    >
      <h2>Datos oficiales de contacto</h2>
      <ul>
        <li>
          <strong>Titular del portal:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Ubicación:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico directo:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>

      <h2>Consultas inmediatas sobre artículos o productos</h2>
      <p>
        Si buscas un análisis concreto dentro de nuestras 1,000 guías de
        semiconductores, quieres consultar datos estacionales del Nasdaq/Dow o
        necesitas orientación sobre qué monitor, Mini PC o GPU en Amazon se
        ajusta mejor a tu escritorio, puedes abrir ahora mismo nuestro chat en
        línea:
      </p>
      <div className="my-6 not-prose">
        <OpenChatButton
          label="Abrir Chat con el Analista IA"
          className="btn btn-buy shine"
        />
      </div>
    </SimplePage>
  );
}
