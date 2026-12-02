import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/content";
import { getCategory } from "@/lib/content";
import { stripMd } from "./Inline";

export default function ArticleCard({ a }: { a: Article }) {
  const cat = getCategory(a.pillar);
  return (
    <article className="card spot group flex flex-col overflow-hidden">
      {a.imageUrl && (
        <Link href={a.path} className="relative block aspect-[16/9] overflow-hidden bg-[#071526]">
          <Image
            src={a.imageUrl}
            alt={a.image.alt || a.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-[#061222]/85 px-2.5 py-1 text-[11px] font-bold text-sky-300 backdrop-blur-sm">
            {a.isPillar ? "Guía Principal" : cat?.shortName || "Análisis"}
          </span>
        </Link>
      )}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <span>{a.readingMinutes || 7} min lectura</span>
            {a.isTransactional && (
              <>
                <span aria-hidden>·</span>
                <span className="font-semibold text-amber-700">Selección Amazon</span>
              </>
            )}
          </div>
          <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-fxink group-hover:text-fxblue transition">
            <Link href={a.path}>{a.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-3 text-sm text-[var(--muted)]">
            {stripMd(a.excerpt)}
          </p>
        </div>
        <div className="mt-4 pt-3 border-t border-[var(--line)] flex items-center justify-between text-xs font-bold text-fxblue">
          <Link href={a.path} className="inline-flex items-center gap-1 hover:underline">
            <span>Leer análisis completo</span>
            <span aria-hidden className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
