import type { ReactNode, Ref } from "react";

import { Icono } from "../iconos.tsx";

type Props = Readonly<{
  ref?: Ref<HTMLButtonElement>;
  /** La clase de color del rombo. */
  rombo: string;
  /** Cuántas fichas tiene detrás. Es el total, no lo que dejó una búsqueda. */
  cantidad: number;
  elegido: boolean;
  alElegir: () => void;
  children: ReactNode;
}>;

/**
 * Un filtro del catálogo: «Todas» o un capítulo.
 *
 * El elegido cambia de color, como en el diseño, y además el rombo por una tilde,
 * para que no se distinga solo por el color. La tilde ocupa el ancho del rombo:
 * así el botón no cambia de medida y los demás no se corren.
 */
export function Filtro({ ref, rombo, cantidad, elegido, alElegir, children }: Props) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={elegido}
      onClick={alElegir}
      className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-ar border border-ar-texto-suave px-4 py-2 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-texto uppercase anillo-foco hover:border-ar-celeste-700 hover:text-ar-celeste-700 aria-pressed:border-ar-marino aria-pressed:bg-ar-marino-100 aria-pressed:text-ar-marino motion-safe:transition-colors motion-safe:duration-200"
    >
      {elegido ? (
        <Icono nombre="check" className="-mx-1 size-3.75" />
      ) : (
        <span aria-hidden="true" className={`ar-rombo ${rombo}`} />
      )}
      {children}
      {/* Para el lector de pantalla: «Próceres, 4 fichas». */}
      <span className="sr-only">, </span>
      <span className="font-ar-texto font-normal tracking-normal text-ar-texto-suave">{cantidad}</span>
      <span className="sr-only">{cantidad === 1 ? " ficha" : " fichas"}</span>
    </button>
  );
}
