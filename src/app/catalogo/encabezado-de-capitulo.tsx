import { FileteConRombo } from "../adornos.tsx";
import type { CapituloDelListado } from "./listado-catalogo.datos";

/**
 * El encabezado de un grupo del listado, con el filete que lo separa de sus
 * láminas. `idDelTitulo` es el que nombra a la sección.
 *
 * El número grande es un adorno: el rótulo ya lo dice. En celular va arriba,
 * porque al costado de «Arquitectura» no entra.
 */
export function EncabezadoDeCapitulo({
  capitulo,
  idDelTitulo,
}: Readonly<{ capitulo: CapituloDelListado; idDelTitulo: string }>) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-8">
        <span aria-hidden="true" className={`font-ar-titulo text-ar-capitulo ${capitulo.color.texto}`}>
          {capitulo.numero}
        </span>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="flex items-center gap-2 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase">
            <span aria-hidden="true" className={`ar-rombo ${capitulo.color.rombo}`} />
            Capítulo {capitulo.numero}
          </p>
          <h2 id={idDelTitulo} className="font-ar-titulo text-ar-capitulo">
            {capitulo.nombre}
          </h2>
          <p className="text-pretty text-ar-texto-suave italic">{capitulo.descripcion}</p>
        </div>
      </div>
      <FileteConRombo />
    </div>
  );
}
