"use client";

import Link from "next/link";

import { BOTON_PRIMARIO, BOTON_SECUNDARIO } from "./_componentes/botones.ts";
import { PaginaDeError } from "./_componentes/pagina-de-error.tsx";

/**
 * Lo que ve el lector cuando una página falla de forma inesperada (ticket
 * #211; ADR 0016, Reglas 4 y 8). Next exige que un límite de error sea Client
 * Component: por eso `"use client"`, y por eso es el componente más chico
 * posible, sin datos ni estado propio.
 *
 * Es el `error` raíz: envuelve todas las páginas pero no a `layout.tsx`. Un
 * fallo del propio layout raíz lo atraparía un `global-error.tsx`, que el
 * ticket no pide y que, sin él, resuelve la página de error de Next.
 *
 * Dice qué pasó y qué puede hacer el lector, sin tecnicismos: no muestra
 * `error.message` (en producción Next lo reemplaza por un texto genérico en
 * inglés) ni el `digest` (no hay a quién informárselo todavía). Y deja claro
 * que el fallo no es suyo: nada castiga.
 *
 * `retry` (estable desde Next 16.3) vuelve a pedir y a renderizar el segmento;
 * es la salida natural cuando el fallo fue pasajero. Si no alcanza, quedan el
 * inicio y el índice del catálogo.
 *
 * El título de la pestaña va con `<title>` de React 19, porque un Client
 * Component no puede exportar `metadata`.
 */
export default function ErrorInesperado({
  retry,
}: Readonly<{
  error: Error & { digest?: string };
  retry: () => void;
}>) {
  return (
    <>
      <title>Algo falló | Argentum</title>
      <PaginaDeError
        titulo="Esta página no pudo mostrarse"
        acciones={
          <>
            <button
              type="button"
              onClick={() => {
                retry();
              }}
              className={BOTON_PRIMARIO}
            >
              Intentar de nuevo
            </button>
            <Link href="/" className={BOTON_SECUNDARIO}>
              Volver al inicio
            </Link>
            <Link href="/catalogo" className={BOTON_SECUNDARIO}>
              Ir al índice del catálogo
            </Link>
          </>
        }
      >
        Algo falló de nuestro lado mientras la preparábamos; no es nada que hayas hecho vos. Probá de nuevo: muchas
        veces alcanza. Si sigue sin aparecer, volvé al inicio y regresá en un rato.
      </PaginaDeError>
    </>
  );
}
