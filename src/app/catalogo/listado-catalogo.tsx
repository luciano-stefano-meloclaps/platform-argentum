"use client";

import { useRef, useState, type ReactNode } from "react";

import type { IdDeCapitulo } from "../capitulos";
import { Buscador } from "./buscador.tsx";
import { EncabezadoDeCapitulo } from "./encabezado-de-capitulo.tsx";
import { contarEntidades, filtrarCapitulos } from "./filtrar-capitulos.ts";
import { Filtro } from "./filtro.tsx";
import { Lamina } from "./lamina.tsx";
import type { CapituloDelListado } from "./listado-catalogo.datos";

/**
 * El listado del Catálogo con sus filtros y su buscador.
 *
 * Es de cliente porque filtra mientras se escribe, sobre los capítulos que la
 * página ya trae. El HTML llega con todas las fichas: sin JavaScript no se puede
 * filtrar, pero sí leer y entrar a cada una.
 */
export function ListadoCatalogo({ capitulos }: Readonly<{ capitulos: CapituloDelListado[] }>) {
  const [elegido, setElegido] = useState<IdDeCapitulo | undefined>(undefined);
  const [busqueda, setBusqueda] = useState("");
  const filtroTodas = useRef<HTMLButtonElement>(null);

  const visibles = filtrarCapitulos(capitulos, { id: elegido, busqueda });

  function verTodas() {
    setElegido(undefined);
    setBusqueda("");
    // El botón que se acaba de tocar desaparece: sin esto, el foco se pierde.
    filtroTodas.current?.focus();
  }

  if (capitulos.length === 0) {
    return <EstadoVacio titulo="Todavía no hay fichas publicadas.">Volvé a pasar más adelante.</EstadoVacio>;
  }

  return (
    <>
      <search className="flex flex-wrap items-center justify-between gap-6 border-b border-ar-filete-oro pb-6">
        <div role="group" aria-label="Capítulos" className="flex flex-wrap gap-3">
          <Filtro
            ref={filtroTodas}
            rombo="text-ar-oro"
            cantidad={contarEntidades(capitulos)}
            elegido={elegido === undefined}
            alElegir={() => {
              setElegido(undefined);
            }}
          >
            Todas
          </Filtro>
          {capitulos.map((capitulo) => (
            <Filtro
              key={capitulo.id}
              rombo={capitulo.color.rombo}
              cantidad={capitulo.entidades.length}
              elegido={elegido === capitulo.id}
              alElegir={() => {
                setElegido(capitulo.id);
              }}
            >
              {capitulo.nombre}
            </Filtro>
          ))}
        </div>

        <Buscador valor={busqueda} alCambiar={setBusqueda} cantidad={contarEntidades(visibles)} />
      </search>

      {visibles.length === 0 && (
        <EstadoVacio
          titulo="No encontramos esa ficha."
          accion={
            <button
              type="button"
              onClick={verTodas}
              className="mt-3 inline-flex min-h-12 cursor-pointer touch-manipulation items-center justify-center rounded-ar border-ar-marino bg-ar-marino px-6 py-2 font-ar-rotulo text-ar-m font-semibold tracking-ar text-ar-sobre-color uppercase ar-doble-filete outline-ar-sobre-color anillo-foco hover:border-ar-oro-700 hover:bg-ar-oro-700 motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-px"
            >
              Ver todas las fichas
            </button>
          }
        >
          Probá con otra palabra.
        </EstadoVacio>
      )}

      {visibles.length > 0 && (
        <div className="flex flex-col gap-18 pt-4">
          {visibles.map((capitulo, indiceDeCapitulo) => {
            const idDelTitulo = `titulo-${capitulo.id}`;

            return (
              // El `id` es el ancla de `/catalogo#proceres`.
              <section
                key={capitulo.id}
                id={capitulo.id}
                aria-labelledby={idDelTitulo}
                className="flex scroll-mt-6 flex-col gap-12"
              >
                <EncabezadoDeCapitulo capitulo={capitulo} idDelTitulo={idDelTitulo} />
                <ul className="grid gap-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-18">
                  {capitulo.entidades.map((entidad, indice) => (
                    <li key={entidad.slug}>
                      <Lamina
                        capitulo={capitulo}
                        entidad={entidad}
                        cargaInmediata={indiceDeCapitulo === 0 && indice < 3}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}

/** Lo que se ve cuando la lista no tiene nada: qué pasa y, si hay, cómo seguir. */
function EstadoVacio({
  titulo,
  children,
  accion,
}: Readonly<{ titulo: string; children: ReactNode; accion?: ReactNode }>) {
  return (
    <div className="flex flex-col items-center gap-3 py-12 text-center">
      <h2 className="font-ar-titulo text-ar-2xl text-balance">{titulo}</h2>
      <p className="text-pretty text-ar-texto-suave italic">{children}</p>
      {accion}
    </div>
  );
}
