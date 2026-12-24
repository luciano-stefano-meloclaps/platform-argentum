import type { Metadata } from "next";
import Link from "next/link";

import { BOTON_NEUTRO_GRANDE, BOTON_PRIMARIO_GRANDE } from "./_componentes/botones.ts";
import { Icono } from "./iconos.tsx";
import { obtenerInicio } from "./inicio.datos.ts";
import { Inicio } from "./inicio.tsx";
import { Portada } from "./portada.tsx";

/**
 * El inicio (ticket #265): el encabezado, los cinco capítulos y las láminas
 * destacadas. Todo lo que muestra sale del catálogo, y nada promete lo que
 * todavía no se puede usar.
 *
 * Next lo prerenderiza en el build.
 */
export const metadata: Metadata = {
  description: "La Argentina, capítulo por capítulo: fichas para leer el país a través de su gente.",
};

export default async function PaginaInicio() {
  const { rotulo, capitulos, destacadas, unaFicha } = await obtenerInicio();

  return (
    <div className="ar-pantalla">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 p-6">
        <Portada
          fondo={
            // Centrado y apoyado en la línea celeste del marco. Mide 620px y no los 820 del diseño, para
            // empezar debajo de la bajada: sin la pregunta de muestra (#278), el encabezado es más bajo.
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.75 left-1/2 ar-sol w-9/10 max-w-155 -translate-x-1/2 text-ar-filete-oro-tenue md:bottom-4.75"
            />
          }
        >
          <div className="flex flex-col items-start gap-8 pt-18 pb-36">
            {rotulo !== undefined && (
              <p className="flex items-center gap-3 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase">
                <span aria-hidden="true" className="ar-raya" />
                {rotulo}
              </p>
            )}
            <h1 id="titulo-inicio" className="font-ar-titulo text-ar-capitulo text-balance">
              La Argentina, <em className="text-ar-oro-700">capítulo</em> por capítulo.
            </h1>
            <p className="max-w-130 text-ar-xl text-pretty italic">
              Fichas para leer el país a través de su gente: quién fue cada uno, qué hizo y qué tiempo le tocó vivir.
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <Link href="/catalogo" className={BOTON_PRIMARIO_GRANDE}>
                Ver el catálogo
                <Icono nombre="arrow-right" className="size-4.5" />
              </Link>
              {unaFicha !== undefined && (
                // Con fondo, porque el sol le pasa por detrás.
                <Link href={unaFicha.enlace} className={`bg-ar-tarjeta ${BOTON_NEUTRO_GRANDE}`}>
                  <span>
                    Leer una ficha<span className="sr-only">: {unaFicha.nombre}</span>
                  </span>
                </Link>
              )}
            </div>
          </div>
        </Portada>

        {/* El título está en la portada, afuera del `<main>`: sin esto, la región no tendría nombre. */}
        <main
          aria-labelledby="titulo-inicio"
          className="flex flex-col gap-12 pb-12 max-md:-mx-3 md:px-[clamp(0px,3vw,--spacing(12))]"
        >
          <Inicio capitulos={capitulos} destacadas={destacadas} />
        </main>
      </div>
    </div>
  );
}
