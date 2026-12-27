import Link from "next/link";

import { Lamina } from "./_componentes/lamina.tsx";
import { FileteConRombo, FileteConSol } from "./adornos.tsx";
import { Icono } from "./iconos.tsx";
import type { CapituloDelInicio, Destacada, Inicio as DatosDelInicio } from "./inicio.datos";

/** Lo que va debajo del encabezado: los capítulos y las láminas destacadas. */
export function Inicio({ capitulos, destacadas }: Readonly<Pick<DatosDelInicio, "capitulos" | "destacadas">>) {
  return (
    <>
      <FileteConSol />
      <Capitulos capitulos={capitulos} />
      {destacadas.length > 0 && (
        <>
          <FileteConRombo />
          <Destacadas destacadas={destacadas} />
        </>
      )}
    </>
  );
}

function Capitulos({ capitulos }: Readonly<{ capitulos: CapituloDelInicio[] }>) {
  return (
    <section aria-labelledby="titulo-capitulos">
      <h2 id="titulo-capitulos" className="sr-only">
        Los cinco capítulos
      </h2>
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-6 xl:gap-x-8">
        {capitulos.map((capitulo) => (
          <li key={capitulo.id}>
            <Capitulo capitulo={capitulo} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Un capítulo. Con fichas, su nombre es un enlace estirado sobre toda la columna,
 * como en la lámina, y «Ver las fichas» se dibuja con `aria-hidden` porque lleva
 * al mismo lugar. Sin fichas es solo texto, y lo dice.
 */
function Capitulo({ capitulo }: Readonly<{ capitulo: CapituloDelInicio }>) {
  const { nombre, descripcion, icono, color, enlace } = capitulo;

  return (
    <div className="group relative flex h-full gap-4 rounded-ar has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-ar-celeste-700 lg:flex-col lg:gap-3">
      <span
        className={`m-1 grid size-13 shrink-0 place-items-center rounded-full border border-current outline outline-offset-3 outline-current ${color.texto}`}
      >
        <Icono nombre={icono} className="size-7" />
      </span>
      <div className="flex grow flex-col gap-3">
        <h3 className="font-ar-titulo text-ar-2xl leading-ar-display">
          {enlace === undefined ? (
            nombre
          ) : (
            <Link
              href={enlace}
              className="touch-manipulation outline-none group-hover:text-ar-celeste-700 after:absolute after:inset-0 motion-safe:transition-colors motion-safe:duration-200"
            >
              {nombre}
            </Link>
          )}
        </h3>
        <p className="grow text-pretty text-ar-texto-suave">{descripcion}</p>
        {enlace === undefined ? (
          <p className="text-ar-s text-ar-texto-suave italic">Todavía sin fichas</p>
        ) : (
          <span
            aria-hidden="true"
            className="flex items-center gap-2 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase"
          >
            Ver las fichas
            <Icono nombre="arrow-right" className="size-4.5" />
          </span>
        )}
      </div>
    </div>
  );
}

function Destacadas({ destacadas }: Readonly<{ destacadas: Destacada[] }>) {
  return (
    <section aria-labelledby="titulo-destacadas" className="flex flex-col gap-8">
      <h2 id="titulo-destacadas" className="font-ar-titulo text-ar-4xl text-balance">
        Láminas destacadas
      </h2>
      <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        {destacadas.map(({ capitulo, entidad }) => (
          <li key={entidad.slug}>
            <Lamina
              capitulo={capitulo}
              entidad={entidad}
              sizes="(min-width: 1280px) 234px, (min-width: 640px) 43vw, 92vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
