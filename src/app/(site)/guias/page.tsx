import type { Metadata } from "next";
import Link from "next/link";

import { CtaFinal } from "@/components/home/CtaFinal";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { NEGOCIO } from "@/lib/constants";
import { GUIAS, rutaGuia } from "@/lib/guias";
import { IMAGEN_COMPARTIR, urlCanonica } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `Guías de gestoría y seguros · ${NEGOCIO.direccion.localidad}` },
  description:
    "Guías claras sobre los trámites más habituales: renta, transferencia de vehículos, autónomos, herencias, partes de accidente y seguros de coche.",
  alternates: { canonical: urlCanonica("/guias") },
  openGraph: {
    title: "Guías prácticas de gestoría y seguros",
    description: "Renta, vehículos, autónomos, herencias y seguros, explicados paso a paso.",
    images: IMAGEN_COMPARTIR,
  },
};

export default function GuiasPage() {
  return (
    <>
      <PageHero
        migas={[{ nombre: "Guías", href: "/guias" }]}
        sobretitulo="Guías prácticas"
        titulo="Trámites y seguros, explicados paso a paso"
        descripcion="Lo que más nos preguntan en la oficina, por escrito: qué papeles hacen falta, qué plazos hay y en qué orden conviene hacer cada cosa."
      />
      <Container as="section" className="py-16 sm:py-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIAS.map((g) => (
            <li
              key={g.slug}
              className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
            >
              <h2 className="text-lg font-bold leading-snug">
                <Link href={rutaGuia(g)} className="after:absolute after:inset-0 group-hover:text-brand-700">
                  {g.titulo}
                </Link>
              </h2>
              <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-slate-600">{g.entradilla}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand-700">
                Leer la guía
                <Icon name="arrow-right" className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </li>
          ))}
        </ul>
      </Container>
      <CtaFinal
        titulo="¿Tu caso no es tan sencillo?"
        descripcion="Las guías dan la idea general. Cuéntanos tu situación y te decimos exactamente qué necesitas."
      />
    </>
  );
}
