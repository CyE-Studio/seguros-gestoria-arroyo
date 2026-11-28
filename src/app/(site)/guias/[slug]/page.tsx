import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PideCita } from "@/components/contacto/PideCita";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { NEGOCIO } from "@/lib/constants";
import { formatearFecha } from "@/lib/format";
import { GUIAS, guiaPorSlug, rutaGuia } from "@/lib/guias";
import { IMAGEN_COMPARTIR, guiaJsonLd, urlCanonica } from "@/lib/seo";
import { PAGINAS_SERVICIO, rutaServicio } from "@/lib/servicios";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Una página por guía (src/lib/guias.ts). */
export const generateStaticParams = () => GUIAS.map((g) => ({ slug: g.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guia = guiaPorSlug((await params).slug);
  if (!guia) return { title: "Guía no encontrada" };
  return {
    title: { absolute: guia.tituloSeo },
    description: guia.descripcionSeo,
    alternates: { canonical: urlCanonica(rutaGuia(guia)) },
    openGraph: {
      type: "article",
      title: guia.titulo,
      description: guia.descripcionSeo,
      url: urlCanonica(rutaGuia(guia)),
      publishedTime: guia.publicada,
      modifiedTime: guia.revisada,
      images: IMAGEN_COMPARTIR,
    },
  };
}

export default async function GuiaPage({ params }: PageProps) {
  const guia = guiaPorSlug((await params).slug);
  if (!guia) notFound();

  const servicio = PAGINAS_SERVICIO.find((p) => `${p.area}/${p.slug}` === guia.servicio);
  const otras = GUIAS.filter((g) => g.slug !== guia.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={guiaJsonLd(guia)} />
      <PageHero
        migas={[
          { nombre: "Guías", href: "/guias" },
          { nombre: guia.titulo, href: rutaGuia(guia) },
        ]}
        sobretitulo="Guía práctica"
        titulo={guia.titulo}
        descripcion={guia.entradilla}
      />

      <Container as="article" className="py-14 sm:py-16">
        <div className="max-w-3xl">
          <p className="text-sm text-slate-500">
            Revisada el <time dateTime={guia.revisada}>{formatearFecha(guia.revisada)}</time> por{" "}
            {NEGOCIO.nombre}
          </p>

          {guia.secciones.map((seccion) => (
            <section key={seccion.titulo} className="mt-10">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">{seccion.titulo}</h2>
              {seccion.lista && (
                <ul className="mt-4 space-y-2.5">
                  {seccion.lista.map((elemento) => (
                    <li key={elemento} className="flex items-start gap-3 text-lg leading-relaxed text-slate-700">
                      <Icon name="check" className="mt-1.5 h-5 w-5 shrink-0 text-brand-700" />
                      <span>{elemento}</span>
                    </li>
                  ))}
                </ul>
              )}
              {seccion.parrafos?.map((parrafo) => (
                <p key={parrafo} className="mt-4 text-lg leading-relaxed text-slate-700">
                  {parrafo}
                </p>
              ))}
            </section>
          ))}

          <p className="mt-10 rounded-2xl bg-slate-50 p-5 text-[15px] leading-relaxed text-slate-600">
            Esta guía explica el caso general y no sustituye al asesoramiento sobre tu situación
            concreta. Las normas y los plazos pueden cambiar: antes de tomar una decisión,
            consúltanos.
          </p>

          {servicio && (
            <Link
              href={rutaServicio(servicio)}
              className="group mt-8 flex items-center justify-between gap-4 rounded-2xl border border-brand-200 bg-brand-50 p-6 transition hover:border-brand-300 hover:shadow-soft"
            >
              <span>
                <span className="block text-sm font-semibold uppercase tracking-wider text-brand-700">
                  {servicio.area === "seguros" ? "Seguros MAPFRE" : "Gestoría"}
                </span>
                <span className="mt-1 block text-lg font-bold text-slate-900">{guia.llamada}</span>
              </span>
              <Icon name="arrow-right" className="h-5 w-5 shrink-0 text-brand-700 transition group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </Container>

      <PideCita
        motivoInicial={servicio?.motivoCita}
        titulo="¿Lo vemos con tus papeles delante?"
        descripcion="Rellena el formulario y te contestamos por WhatsApp. Te diremos qué documentación traer."
      />

      <section aria-labelledby="otras-guias" className="border-t border-slate-200 bg-slate-50 py-14">
        <Container>
          <h2 id="otras-guias" className="text-xl font-bold">
            Otras guías
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {otras.map((g) => (
              <li key={g.slug}>
                <Link
                  href={rutaGuia(g)}
                  className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 font-semibold text-slate-900 shadow-soft transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
                >
                  {g.titulo}
                  <Icon name="arrow-right" className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-brand-700" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/guias" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline">
              <Icon name="arrow-left" className="h-4 w-4" />
              Todas las guías
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
