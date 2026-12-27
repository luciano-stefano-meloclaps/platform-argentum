import type { Metadata } from "next";

import { Barra } from "../barra.tsx";
import { obtenerTarjetasDelMazo } from "./tarjetas-repaso.datos.ts";
import { TarjetasRepaso } from "./tarjetas-repaso.tsx";

/**
 * Las tarjetas de repaso (ticket #267): el único mazo, con todas las fichas
 * publicadas.
 *
 * Next la prerenderiza en el build, igual que el Catálogo: el mazo sale siempre
 * igual, y el recorrido corre en el navegador.
 */
export const metadata: Metadata = {
  title: "Tarjetas | Argentum",
  description: "Repasá las fichas de Argentum con tarjetas de verdadero o falso.",
};

export default async function PaginaTarjetas() {
  const tarjetas = await obtenerTarjetasDelMazo();

  return (
    <div className="ar-pantalla">
      <div className="mx-auto flex max-w-295 flex-col gap-6 p-6 md:gap-12">
        <header>
          <Barra seccion="tarjetas" />
        </header>
        <main id="contenido" className="pb-12 max-md:-mx-3">
          <TarjetasRepaso tarjetas={tarjetas} />
        </main>
      </div>
    </div>
  );
}
