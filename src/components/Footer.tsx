import Link from "next/link";
import Logo from "./Logo";
import categories from "@/data/categories.json";
import {
  FINANCIAL_DISCLAIMER,
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
} from "@/lib/content";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";

export default function Footer() {
  const marketSilos = categories.slice(0, 6);
  const hardwareSilos = categories.slice(6, 12);

  return (
    <footer className="border-t border-white/10 bg-[#050d1a] text-white/80">
      <div className="wrap py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo dark />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Portal financiero especializado en empresas de semiconductores,
              estacionalidad histórica cuantitativa de Wall Street (Dow Jones,
              Nasdaq, S&amp;P 500 y PHLX Semiconductor SOX) y guías técnicas de
              hardware de IA y setups de trading en Amazon.
            </p>
            <div className="mt-4 space-y-1 text-xs text-white/65">
              <p>
                <strong className="text-white">Domicilio:</strong>{" "}
                {LEGAL_LOCATION}
              </p>
              <p>
                <strong className="text-white">Contacto:</strong>{" "}
                <a
                  href={`mailto:${LEGAL_EMAIL}`}
                  className="text-sky-300 hover:underline"
                >
                  {LEGAL_EMAIL}
                </a>
              </p>
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-wider text-sky-300">
              Bolsa &amp; Semiconductores
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/noticias/" className="hover:text-white transition">
                  🔴 Últimas Noticias (6 al día)
                </Link>
              </li>
              <li>
                <Link
                  href="/estadisticas-mercado/"
                  className="hover:text-white transition"
                >
                  📊 Estadística Semanal &amp; Mensual
                </Link>
              </li>
              {marketSilos.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}/`}
                    className="hover:text-white transition"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-wider text-emerald-300">
              Hardware IA &amp; Setup Amazon
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {hardwareSilos.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}/`}
                    className="hover:text-white transition"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-wider text-amber-300">
              Transparencia &amp; Legal
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/sobre-nosotros/"
                  className="hover:text-white transition"
                >
                  Sobre RadarSemis y Metodología
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-editorial/"
                  className="hover:text-white transition"
                >
                  Política Editorial y Datos
                </Link>
              </li>
              <li>
                <Link
                  href="/divulgacion-de-afiliados/"
                  className="hover:text-white transition"
                >
                  Divulgación de Afiliados Amazon
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-legal/"
                  className="hover:text-white transition"
                >
                  Aviso Legal y Descargo Financiero
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidad/"
                  className="hover:text-white transition"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-cookies/"
                  className="hover:text-white transition"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link href="/contacto/" className="hover:text-white transition">
                  Contacto Editorial
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/55 space-y-2.5">
          <p>
            <strong className="text-white/80">
              Divulgación de Afiliados de Amazon:
            </strong>{" "}
            En calidad de Afiliado de Amazon, RadarSemis.com obtiene ingresos
            por las compras adscritas que cumplen los requisitos aplicables en
            Amazon Estados Unidos (<code>{AMAZON_TAG_US}</code>) y Amazon España
            (<code>{AMAZON_TAG_ES}</code>), sin coste adicional para el lector.
          </p>
          <p>
            <strong className="text-white/80">
              Descargo de Responsabilidad Financiera:
            </strong>{" "}
            Atención: {FINANCIAL_DISCLAIMER}.
          </p>
          <p className="pt-2 text-white/70">
            © {new Date().getFullYear()} RadarSemis.com · Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-sky-300 underline underline-offset-4 hover:text-emerald-300 transition"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
