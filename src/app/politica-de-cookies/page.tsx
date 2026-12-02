import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
  SITE_URL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Política de Cookies y Almacenamiento Local",
  description:
    "Información sobre el uso de almacenamiento local técnico y cookies de afiliación en RadarSemis.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-cookies/` },
};

export default function PoliticaCookiesPage() {
  return (
    <SimplePage
      eyebrow="Transparencia Técnica"
      title="Política de Cookies"
      subtitle="Uso mínimo de almacenamiento técnico local y funcionamiento de enlaces externos."
      crumb={{ name: "Política de Cookies", href: "/politica-de-cookies/" }}
    >
      <h2>1. Titularidad</h2>
      <p>
        Esta política aplica al sitio web <strong>RadarSemis.com</strong>,
        operado por <strong>{LEGAL_OWNER}</strong>, domiciliado en{" "}
        <strong>{LEGAL_LOCATION}</strong>, con correo de contacto{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>

      <h2>2. ¿Qué tecnologías de almacenamiento emplea RadarSemis.com?</h2>
      <p>
        Priorizamos la velocidad de carga y la privacidad del lector. En nuestro
        dominio utilizamos almacenamiento local del navegador (
        <code>localStorage</code> / <code>sessionStorage</code>) estrictamente
        funcional para:
      </p>
      <ul>
        <li>
          Recordar tu preferencia de tienda regional (<code>Amazon.com</code> EE.
          UU. o <code>Amazon.es</code> España) en las tablas de hardware y
          libros.
        </li>
        <li>
          Mantener el historial reciente de tu conversación activa con el
          Analista IA mientras navegas entre noticias y guías.
        </li>
        <li>
          Evitar mostrar avisos flotantes repetidos durante una misma sesión de
          lectura.
        </li>
      </ul>

      <h2>3. Cookies de terceros (Google AdSense y Amazon)</h2>
      <p>
        Utilizamos servicios de terceros que pueden instalar cookies en tu
        navegador para fines publicitarios o de atribución comercial:
      </p>
      <ul>
        <li>
          <strong>Google AdSense:</strong> Google, como proveedor tercero,
          utiliza cookies (como la cookie de publicidad de Google) para mostrar
          anuncios en RadarSemis.com en función de tus visitas previas a este u
          otros sitios web. Puedes gestionar o inhabilitar la publicidad
          personalizada desde{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Configuración de anuncios de Google
          </a>
          .
        </li>
        <li>
          <strong>Amazon Associates:</strong> al pulsar un enlace de afiliado
          hacia <code>Amazon.com</code> o <code>Amazon.es</code>, Amazon
          establece en su propio dominio las cookies necesarias para atribuir
          correctamente la referencia comercial conforme a las condiciones de su
          programa de afiliados.
        </li>
      </ul>

      <h2>4. Cómo gestionar o borrar cookies y almacenamiento local</h2>
      <p>
        Puedes eliminar en cualquier momento los datos de navegación y cookies
        desde la configuración de Chrome, Safari, Firefox, Edge o Brave, o
        pulsar el botón «Reiniciar» dentro del asistente de chat para limpiar tu
        sesión local. Para cualquier duda adicional, escríbenos a{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
    </SimplePage>
  );
}
