import type { Metadata } from "next";
import Link from "next/link";

import { BOTON_PRIMARIO, BOTON_SECUNDARIO } from "./_componentes/botones.ts";
import { PaginaDeError } from "./_componentes/pagina-de-error.tsx";

/**
 * El único 404 de la aplicación (ticket #211; ADR 0016, Regla 8).
 *
 * Lo ven dos lectores distintos con la misma pantalla:
 *
 * - el que escribe una dirección que no existe (`/lo-que-sea`): Next cae acá
 *   porque es el `not-found` raíz;
 * - el que entra a una ficha con un slug inexistente (`/catalogo/<slug>`):
 *   con `dynamicParams = false` la página ni siquiera se ejecuta y Next sirve
 *   este mismo archivo. Por eso no hay un `not-found` en el segmento
 *   `catalogo/[slug]`: sería código muerto en producción y, en desarrollo
 *   —donde el slug desconocido sí llega a `notFound()`—, un segundo 404
 *   distinto del que ve el lector real.
 *
 * Es un `not-found.tsx` raíz y no un `global-not-found.tsx`: este último es
 * experimental y sirve para apps con varios layouts raíz, que no es el caso.
 * Al renderizarse dentro de `layout.tsx`, hereda las fuentes y
 * `globals.css` sin repetirlos.
 *
 * En lenguaje humano: nadie que llegue acá sabe qué es un "404", y decírselo
 * no lo ayuda a encontrar lo que buscaba. Dos salidas, al índice del catálogo
 * y al inicio.
 */
export const metadata: Metadata = {
  title: "Página no encontrada | Argentum",
};

export default function NoEncontrado() {
  return (
    <PaginaDeError
      titulo="Esta página no existe"
      acciones={
        <>
          <Link href="/catalogo" className={BOTON_PRIMARIO}>
            Ir al índice del catálogo
          </Link>
          <Link href="/" className={BOTON_SECUNDARIO}>
            Volver al inicio
          </Link>
        </>
      }
    >
      La dirección no lleva a ninguna página de Argentum. Puede que esté mal escrita, o que la ficha que buscás todavía no
      forme parte del catálogo.
    </PaginaDeError>
  );
}
