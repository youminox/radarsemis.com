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
  title: "Aviso Legal y Descargo de Responsabilidad Financiera",
  description:
    "Información legal del titular CARLOS EDEN LINGAN BORJA (Lima, Perú), propiedad intelectual y descargo de responsabilidad financiera de RadarSemis.com.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <SimplePage
      eyebrow="Transparencia Jurídica"
      title="Aviso Legal y Condiciones de Uso"
      subtitle="Identificación del titular del sitio web, alcance informativo y descargo de responsabilidad financiera."
      crumb={{ name: "Aviso Legal", href: "/aviso-legal/" }}
    >
      <h2>1. Datos identificativos del titular</h2>
      <p>
        En cumplimiento de las buenas prácticas internacionales de transparencia
        digital y comercio electrónico, se informa a los usuarios y lectores que
        el presente portal web <strong>RadarSemis.com</strong> ({SITE_URL}) es
        titularidad de:
      </p>
      <ul>
        <li>
          <strong>Titular y responsable editorial:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico de contacto:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
        <li>
          <strong>Dominio oficial:</strong> {SITE_URL}
        </li>
      </ul>

      <h2>2. Objeto del portal y ausencia de asesoramiento financiero</h2>
      <p>
        <strong>RadarSemis.com</strong> es una publicación digital independiente
        dedicada al periodismo sectorial sobre empresas de semiconductores,
        divulgación tecnológica de arquitecturas de silicio, compilación de
        estadísticas históricas cuantitativas de índices bursátiles (Dow Jones,
        Nasdaq Composite, S&amp;P 500 y PHLX Semiconductor Index) y guías
        comparativas de equipamiento informático y bibliografía especializada.
      </p>
      <p>
        <strong>IMPORTANTE — Descargo Financiero:</strong> Ningún artículo,
        crónica diaria, tabla de estacionalidad semanal o mensual, ni respuesta
        del asistente automatizado de <strong>RadarSemis.com</strong> constituye
        asesoramiento financiero, fiscal o jurídico personalizado, ni
        recomendación de compra, mantenimiento o venta de acciones, ETFs,
        opciones o derivados. Toda inversión en renta variable conlleva riesgos
        significativos, incluida la pérdida parcial o total del capital
        invertido. Los rendimientos y frecuencias históricas de las últimas
        décadas no garantizan resultados futuros. Antes de tomar cualquier
        decisión financiera, consulte con un asesor registrado en su
        jurisdicción.
      </p>

      <h2>3. Participación en el Programa de Afiliados de Amazon</h2>
      <p>
        {LEGAL_OWNER} participa en el Programa de Afiliados de Amazon EU y
        Amazon Services LLC Associates Program, programas de publicidad para
        afiliados diseñados para ofrecer a sitios web un modo de obtener
        comisiones por publicidad, publicitando e incluyendo enlaces a{" "}
        <code>Amazon.com</code> (ID de rastreo: <code>{AMAZON_TAG_US}</code>) y{" "}
        <code>Amazon.es</code> (ID de seguimiento: <code>{AMAZON_TAG_ES}</code>).
        En calidad de Afiliado de Amazon, RadarSemis.com obtiene ingresos por
        las compras adscritas que cumplen los requisitos aplicables, sin ningún
        sobrecoste para el comprador.
      </p>

      <h2>4. Propiedad intelectual y marcas de terceros</h2>
      <p>
        Los textos originales, diseños gráficos, código fuente, infografías SVG
        y compilaciones analíticas de RadarSemis.com están protegidos por la
        normativa de propiedad intelectual. Todas las denominaciones sociales y
        tickers bursátiles citados con fines informativos (NVIDIA, TSMC, ASML,
        AMD, Broadcom, Micron, Intel, ARM, Amazon, entre otros) pertenecen a sus
        respectivos titulares legítimos, sin que exista vínculo societario ni
        patrocinio oficial salvo indicación expresa.
      </p>

      <h2>5. Legislación aplicable y contacto</h2>
      <p>
        Para cualquier consulta legal, rectificación o comunicación formal, el
        usuario puede dirigirse directamente a <strong>{LEGAL_OWNER}</strong>,
        domiciliado en <strong>{LEGAL_LOCATION}</strong>, mediante el correo{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
    </SimplePage>
  );
}
