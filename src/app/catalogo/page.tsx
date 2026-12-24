import type { Metadata } from "next";

import { Portada } from "../portada.tsx";
import { obtenerCapitulosDelCatalogo } from "./listado-catalogo.datos.ts";
import { ListadoCatalogo } from "./listado-catalogo.tsx";

/**
 * El Catálogo (ticket #274): todas las fichas publicadas, por capítulo, con
 * filtros y buscador. Cada grupo se enlaza con `/catalogo#<capítulo>`.
 *
 * Next la prerenderiza en el build: no lee `searchParams` ni ninguna otra API
 * dinámica, y el filtrado corre en el navegador.
 */
export const metadata: Metadata = {
  title: "Catálogo | Argentum",
  description: "Todas las fichas de Argentum, por capítulo, con un buscador por tema.",
};

export default async function PaginaCatalogo() {
  const capitulos = await obtenerCapitulosDelCatalogo();

  return (
    <div className="ar-pantalla">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 p-6">
        <Portada
          seccion="catalogo"
          fondo={
            // Se apoya en la línea celeste del marco. En celular el texto termina más arriba, para no taparlo.
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 bottom-3.75 ar-sol w-60 text-ar-filete-oro-tenue md:right-14 md:bottom-4.75 md:w-95"
            />
          }
        >
          <div className="flex max-w-170 flex-col gap-4 pt-12 pb-18 md:pb-12">
            <p className="flex items-center gap-3 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase">
              <span aria-hidden="true" className="ar-raya" />
              Catálogo
            </p>
            <h1 id="titulo-catalogo" className="font-ar-titulo text-ar-display">
              Todas las fichas
            </h1>
            <p className="text-ar-xl text-pretty italic">Elegí un capítulo o buscá un tema.</p>
          </div>
        </Portada>

        {/* El título está en la portada, afuera del `<main>`: sin esto, la región no tendría nombre. */}
        <main
          aria-labelledby="titulo-catalogo"
          className="flex flex-col gap-12 pb-12 max-md:-mx-3 md:px-[clamp(0px,4vw,--spacing(12))]"
        >
          <ListadoCatalogo capitulos={capitulos} />
        </main>
      </div>
    </div>
  );
}
