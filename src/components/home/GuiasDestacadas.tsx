import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GUIAS, rutaGuia } from "@/lib/guias";

/** Tres guías en la portada: contenido útil y enlaces internos hacia el resto. */
export function GuiasDestacadas() {
  return (
    <section aria-labelledby="guias-titulo" className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="guias-titulo"
            alineacion="left"
            sobretitulo="Guías prácticas"
            titulo="Antes de venir, por si te ayuda"
            descripcion="Los trámites que más nos preguntan, explicados paso a paso."
          />
          <Button href="/guias" variante="outline" className="shrink-0">
            Ver todas las guías
            <Icon name="arrow-right" className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Button>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIAS.slice(0, 3).map((g) => (
            <li
              key={g.slug}
              className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
            >
              <h3 className="text-lg font-bold leading-snug">
                <Link href={rutaGuia(g)} className="after:absolute after:inset-0 group-hover:text-brand-700">
                  {g.titulo}
                </Link>
              </h3>
              <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-slate-600">{g.entradilla}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand-700">
                Leer la guía
                <Icon name="arrow-right" className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
