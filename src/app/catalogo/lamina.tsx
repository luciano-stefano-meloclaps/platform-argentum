import Image from "next/image";
import Link from "next/link";

import type { Capitulo } from "../capitulos";
import { Icono } from "../iconos.tsx";
import type { EntidadDelListado } from "./listado-catalogo.datos";

type Props = Readonly<{
  capitulo: Capitulo;
  entidad: EntidadDelListado;
  /** Las que se ven al abrir la pantalla no esperan a que el lector baje. */
  cargaInmediata?: boolean;
}>;

/**
 * La lámina: una entidad en el listado de su capítulo. No es la ficha, que es la
 * página a la que lleva.
 *
 * - **El ancho lo pone la grilla** y el alto, el contenido: ni el nombre ni el
 *   resumen se cortan (ADR 0033).
 * - **El enlace es el nombre**, estirado sobre toda la lámina con un `::after`.
 *   Así el lector de pantalla anuncia «José de San Martín» y no la lámina entera.
 *   Su `z-10` lo pone por encima de la imagen, que si no taparía el clic.
 * - **«Ver más» se dibuja, pero no es otro enlace**: reacciona con la lámina y va
 *   con `aria-hidden`, porque lleva al mismo lugar que el nombre.
 * - **El orden del código no es el visual:** el nombre va primero, para que quien
 *   escucha sepa de quién son el número, el retrato y los años.
 * - **El anillo de foco va en la lámina**, y no con `anillo-foco`, porque quien
 *   recibe el foco es el enlace de adentro. Los valores son los mismos.
 */
export function Lamina({ capitulo, entidad, cargaInmediata = false }: Props) {
  const { slug, numero, nombre, resumen, dato, imagen } = entidad;
  const { color } = capitulo;

  return (
    <article className="group relative flex h-full flex-col items-center gap-4 rounded-ar border-ar-oro bg-ar-tarjeta p-4 pb-6 text-center ar-doble-filete outline-ar-filete-oro hover:shadow-ar has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-ar-oro-700 motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1">
      <h3 className="order-3 mt-1 font-ar-titulo text-ar-2xl text-balance">
        <Link
          href={`/catalogo/${slug}`}
          className="touch-manipulation outline-none after:absolute after:inset-0 after:z-10"
        >
          {nombre}
        </Link>
      </h3>

      <div className="order-1 flex w-full items-center justify-between gap-3 font-ar-rotulo text-ar-s font-semibold tracking-ar whitespace-nowrap uppercase">
        <p>N.º {String(numero).padStart(3, "0")}</p>
        <p
          className={`flex items-center gap-2 rounded-ar-s border border-current px-2 py-1 ${color.texto} ${color.tinte}`}
        >
          <span aria-hidden="true" className={`ar-rombo ${color.rombo}`} />
          {capitulo.nombre}
        </p>
      </div>

      {/* El triple marco. El retrato va adentro de la última línea, para que se vean las tres. */}
      <div className={`order-2 w-full border border-current p-1 ${color.texto}`}>
        <div
          className={`relative flex aspect-square items-center justify-center border border-current ${color.tinte}`}
        >
          <div className="absolute inset-1.25 border border-current/45">
            {imagen !== undefined && (
              <Image
                src={imagen.ruta}
                alt={imagen.textoAlternativo}
                fill
                loading={cargaInmediata ? "eager" : "lazy"}
                sizes="(min-width: 1280px) 288px, (min-width: 1024px) 23vw, (min-width: 640px) 40vw, 88vw"
                className="object-cover object-top"
              />
            )}
          </div>
          {imagen === undefined && <Icono nombre={capitulo.icono} className="size-20" />}
          <p className="absolute right-2.5 bottom-2.5 border border-current bg-ar-tarjeta px-2 py-1 font-ar-titulo text-ar-xl whitespace-nowrap">
            {dato.etiqueta !== undefined && <span className="sr-only">{dato.etiqueta}: </span>}
            {dato.valor}
          </p>
        </div>
      </div>

      <p className="order-4 max-w-75 flex-1 text-pretty text-ar-texto-suave">{resumen}</p>

      <span
        aria-hidden="true"
        className="order-5 mt-2 flex min-h-11 items-center justify-center gap-3 self-stretch rounded-ar px-4 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-marino uppercase ar-doble-filete group-hover:bg-ar-oro-100 group-hover:text-ar-oro-700 motion-safe:transition-colors motion-safe:duration-200"
      >
        Ver más
        <Icono nombre="arrow-right" className="size-4.5" />
      </span>
    </article>
  );
}
