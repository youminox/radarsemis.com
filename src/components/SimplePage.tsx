import Header from "./Header";
import Footer from "./Footer";
import Breadcrumbs from "./Breadcrumbs";
import ClientEffects from "./ClientEffects";

export default function SimplePage({
  eyebrow,
  title,
  subtitle,
  crumb,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumb: { name: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="pt-[68px]">
        <section className="bg-gradient-to-b from-fxsky via-white to-white py-12">
          <div className="wrap max-w-4xl">
            <Breadcrumbs items={[crumb]} />
            <p className="eyebrow mt-5">{eyebrow}</p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-fxink">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 text-lg text-[var(--muted)] leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </section>
        <section className="pb-20">
          <div className="wrap max-w-4xl prose-fx">{children}</div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickyBar={false} />
    </>
  );
}
