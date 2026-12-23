import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
  SITE_URL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Política de Privacidad y Protección de Datos",
  description:
    "Política de privacidad de RadarSemis.com, responsable del tratamiento CARLOS EDEN LINGAN BORJA (Lima, Perú · info@charlielingan.com).",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <SimplePage
      eyebrow="Privacidad y Datos"
      title="Política de Privacidad"
      subtitle="Cómo protegemos y tratamos la información técnica y las consultas enviadas en RadarSemis.com."
      crumb={{
        name: "Política de Privacidad",
        href: "/politica-de-privacidad/",
      }}
    >
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>
          <strong>Responsable:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico para ejercicio de derechos:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>

      <h2>2. Qué datos recopilamos y con qué finalidad</h2>
      <p>
        RadarSemis.com está diseñado para poderse leer libremente sin exigir
        registro de cuenta ni datos financieros personales. Únicamente tratamos:
      </p>
      <ul>
        <li>
          <strong>Consultas al Asistente IA en línea:</strong> cuando utilizas
          voluntariamente el chat interactivo del portal, almacenamos el texto
          de la consulta, un identificador técnico anónimo de sesión y la URL
          desde la que se realiza la pregunta con el fin de ofrecer respuestas
          contextuales, prevenir abusos automatizados y mejorar la calidad de
          nuestras guías en el panel de administración de {LEGAL_OWNER}. Te
          recomendamos no introducir datos personales sensibles en el chat.
        </li>
        <li>
          <strong>Comunicaciones por correo electrónico:</strong> si nos
          escribes a <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>,
          utilizaremos tu dirección y mensaje exclusivamente para responder a tu
          solicitud editorial o técnica.
        </li>
        <li>
          <strong>Métricas técnicas agregadas:</strong> registros estándar de
          navegación y clics salientes hacia recursos recomendados para evaluar
          qué contenidos resultan más útiles a nuestros lectores.
        </li>
      </ul>

      <h2>3. Base jurídica y conservación</h2>
      <p>
        El tratamiento se basa en el consentimiento del usuario al iniciar una
        consulta o comunicación y en el interés legítimo de mantener la
        seguridad operativa del sitio web (Ley N.º 29733 de Protección de Datos
        Personales del Perú y estándares internacionales equivalentes como el
        RGPD). Los registros técnicos se conservan durante el tiempo
        estrictamente necesario para cumplir dichas finalidades.
      </p>

      <h2>4. Destinatarios, publicidad (Google AdSense) e infraestructura tecnológica</h2>
      <p>
        No vendemos ni cedemos datos personales a terceros. Utilizamos
        proveedores de infraestructura en la nube de primer nivel (alojamiento
        web Vercel, base de datos Supabase y procesamiento de lenguaje natural
        mediante API segura) sujetos a acuerdos de confidencialidad y seguridad.
        Al hacer clic en enlaces hacia Amazon.com o Amazon.es, pasarás a regirte
        por la política de privacidad de Amazon.
      </p>
      <p>
        Asimismo, este sitio utiliza <strong>Google AdSense</strong> para
        mostrar publicidad. Proveedores externos, incluido Google, emplean
        cookies para publicar anuncios basados en las visitas anteriores del
        usuario a RadarSemis.com o a otros sitios web. El uso de cookies de
        publicidad permite a Google y a sus socios mostrar anuncios relevantes;
        puedes inhabilitar la publicidad personalizada en cualquier momento
        desde{" "}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Configuración de anuncios de Google
        </a>
        .
      </p>

      <h2>5. Derechos del usuario</h2>
      <p>
        Puedes ejercer en cualquier momento tus derechos de acceso,
        rectificación, cancelación, supresión u oposición escribiendo a{" "}
        <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION}) en la dirección{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
    </SimplePage>
  );
}
