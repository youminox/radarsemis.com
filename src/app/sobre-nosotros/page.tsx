import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
  SITE_URL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobre RadarSemis.com y Carlos Eden Lingan Borja",
  description:
    "Conoce el propósito de RadarSemis.com, fundado por Carlos Eden Lingan Borja en Lima, Perú, para unir análisis de semiconductores, estadística bursátil y hardware IA.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <SimplePage
      eyebrow="Quiénes Somos"
      title="Sobre RadarSemis.com"
      subtitle="Inteligencia sectorial en semiconductores, probabilidades históricas de mercado e ingeniería de hardware en español."
      crumb={{ name: "Sobre Nosotros", href: "/sobre-nosotros/" }}
    >
      <h2>Por qué nació RadarSemis.com</h2>
      <p>
        Los semiconductores son el petróleo y la infraestructura crítica del
        siglo XXI: cada avance en inteligencia artificial, centros de datos en
        la nube, vehículos autónomos y supercomputación depende de una cadena de
        suministro extraordinariamente compleja liderada por compañías como
        NVIDIA, TSMC, ASML, Broadcom, AMD y Micron. Sin embargo, gran parte de
        la información disponible en español fragmenta la física del chip por un
        lado y la realidad bursátil de Wall Street por otro.
      </p>
      <p>
        <strong>RadarSemis.com</strong> une ambos mundos en una sola plataforma
        diseñada para traders, inversores de largo plazo e ingenieros:
      </p>
      <ul>
        <li>
          <strong>Cobertura diaria en dos ediciones:</strong> seguimiento
          temprano y vespertino de las noticias corporativas y catalizadores que
          mueven al sector de chips.
        </li>
        <li>
          <strong>Laboratorio estadístico multidecadal:</strong> análisis
          cuantitativo objetivo de cierres semanales y mensuales en Dow Jones,
          Nasdaq, S&amp;P 500 e índice SOX para contextualizar probabilidades
          estacionales.
        </li>
        <li>
          <strong>Enciclopedia estructurada de 1,000 guías:</strong> desde cómo
          leer los días de inventario en un balance 10-Q hasta qué monitor de
          49&quot; o GPU CUDA elegir para tu estación de trabajo.
        </li>
      </ul>

      <h2>Dirección y titularidad</h2>
      <p>
        El proyecto es fundado y dirigido por <strong>{LEGAL_OWNER}</strong>,
        domiciliado en <strong>{LEGAL_LOCATION}</strong>. Para propuestas
        editoriales, correcciones técnicas o consultas institucionales puedes
        escribir directamente a{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
    </SimplePage>
  );
}
