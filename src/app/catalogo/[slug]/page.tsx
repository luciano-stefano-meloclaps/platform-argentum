import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { listarSlugs } from "../../../catalogo/catalogo.ts";
import { Barra } from "../../barra.tsx";
import type { Capitulo } from "../../capitulos";
import { obtenerFicha } from "./ficha.datos.ts";
import { Ficha } from "./ficha.tsx";

/**
 * La ficha de una entidad (ticket #102), en `/catalogo/<slug>`. La dirección no
 * lleva el tipo, porque el slug es único en todo el catálogo (ADR 0013).
 *
 * Next prerenderiza todas en el build. Un slug que no existe es 404 sin ejecutar
 * esta página, y lo muestra `src/app/not-found.tsx` (ADR 0016, Reglas 5 y 8). El
 * `notFound()` de abajo queda para `next dev` y para estrechar el tipo.
 */
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await listarSlugs();

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalogo/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ficha = await obtenerFicha(slug);

  if (ficha === undefined) return { title: "Página no encontrada | Argentum" };

  return { title: `${ficha.nombre} | Argentum`, description: ficha.resumen };
}

export default async function PaginaFicha({ params }: PageProps<"/catalogo/[slug]">) {
  const { slug } = await params;
  const ficha = await obtenerFicha(slug);

  if (ficha === undefined) notFound();

  return (
    <div className="ar-pantalla">
      <div className="mx-auto flex max-w-295 flex-col gap-4 p-6 lg:gap-12">
        {/*
         * Desde `lg`, las migas comparten la celda de la barra: van en su misma
         * línea, a la derecha. Su `relative` las pone por encima de ella, que si no
         * se queda con los clics.
         */}
        <header className="grid gap-2 lg:*:[grid-area:1/1]">
          <Barra seccion="catalogo" interior />
          <Migas capitulo={ficha.capitulo} />
        </header>
        <main id="contenido" className="flex flex-col gap-12 pb-12">
          <Ficha ficha={ficha} />
        </main>
      </div>
    </div>
  );
}

const enlaceDeMigas =
  "flex min-h-11 touch-manipulation items-center rounded-ar underline-offset-4 anillo-foco hover:text-ar-celeste-700 hover:underline motion-safe:transition-colors motion-safe:duration-200";

function Migas({ capitulo }: Readonly<{ capitulo: Capitulo }>) {
  return (
    <nav aria-label="Migas de pan" className="lg:relative lg:self-start lg:justify-self-end lg:pt-2">
      <ol className="flex items-center gap-3 font-ar-rotulo text-ar-s font-semibold tracking-ar uppercase">
        <li>
          <Link href="/catalogo" className={`${enlaceDeMigas} text-ar-texto-suave`}>
            Catálogo
          </Link>
        </li>
        <li className="flex items-center gap-3">
          <span aria-hidden="true" className="text-ar-texto-suave">
            /
          </span>
          <Link href={`/catalogo#${capitulo.id}`} className={`${enlaceDeMigas} text-ar-celeste-700`}>
            {capitulo.nombre}
          </Link>
        </li>
      </ol>
    </nav>
  );
}
