import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-[68px] min-h-[75vh] grid place-items-center bg-gradient-to-b from-fxsky to-white py-20">
        <div className="wrap max-w-xl text-center">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold text-fxink">
            Página no encontrada
          </h1>
          <p className="mt-3 text-[var(--muted)]">
            El análisis o ticker que buscas pudo haber cambiado de categoría.
            Explora nuestras noticias diarias de semiconductores o el laboratorio
            estadístico semanal.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-buy shine">
              Volver a Portada
            </Link>
            <Link href="/noticias/" className="btn btn-ghost">
              Noticias en Vivo →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
