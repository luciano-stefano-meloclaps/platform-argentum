import type { ReactNode } from "react";

import { FileteConSol } from "../adornos.tsx";
import { Barra } from "../barra.tsx";

/**
 * La página entera de `error.tsx` y `not-found.tsx`: qué pasó y cómo seguir,
 * con la barra arriba para que el lector no pierda la navegación.
 *
 * En celular las acciones van una debajo de la otra, a todo el ancho. Desde `sm`
 * van en fila y, si no entran, pasan al renglón siguiente.
 */
export function PaginaDeError({
  titulo,
  children,
  acciones,
}: Readonly<{ titulo: string; children: ReactNode; acciones: ReactNode }>) {
  return (
    <div className="flex flex-col ar-pantalla">
      <div className="mx-auto flex w-full max-w-295 flex-1 flex-col gap-6 p-6 md:gap-12">
        <header>
          <Barra />
        </header>
        <main
          id="contenido"
          className="flex flex-1 flex-col items-center justify-center gap-6 pb-12 text-center max-md:-mx-3"
        >
          <div className="w-full max-w-120">
            <FileteConSol />
          </div>
          <h1 className="font-ar-titulo text-ar-display text-balance">{titulo}</h1>
          <p className="max-w-[34em] text-ar-l leading-ar-lectura text-pretty text-ar-texto-suave">{children}</p>
          <div className="mt-3 flex flex-col gap-3 max-sm:w-full sm:flex-row sm:flex-wrap sm:justify-center">
            {acciones}
          </div>
        </main>
      </div>
    </div>
  );
}
