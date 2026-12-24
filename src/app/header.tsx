import Link from "next/link";

import { NavPrincipal } from "./nav-principal.tsx";

/**
 * La barra de todas las pantallas: logotipo, destinos y la doble línea `oro`.
 * El sistema de diseño (ADR 0032) no la trae; su forma la definió el
 * `brand-specialist` en el #125.
 *
 * Dos renglones a la izquierda en celular y uno solo desde `sm`. Los tres
 * destinos están siempre a la vista, también a 320px.
 *
 * Es estática y no lee la sesión: hacerlo acá volvería dinámicas todas las
 * rutas (ADR 0020). La única parte de cliente es `NavPrincipal`.
 */
export function Header() {
  return (
    <header className="relative bg-crema">
      {/*
       * Oculto hasta que recibe foco. El relleno y el alto van con `focus:`
       * porque `not-sr-only` los pone en cero. Con `left-2` y `px-3` tapa el
       * logotipo entero sin llegar a «Catálogo». Su destino es el
       * `id="contenido"` del `<main>` de cada pantalla.
       */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:flex focus:min-h-11 focus:items-center focus:rounded-radio-suave focus:bg-azul focus:px-3 focus:text-ui focus:text-on-azul anillo-foco"
      >
        Saltar al contenido
      </a>

      {/*
       * `items-baseline` apoya el logotipo y los destinos en el mismo renglón;
       * «vista previa» cuelga debajo. `gap-y-1` y `py-2` dejan lugar al anillo
       * de foco, que sobresale 5px, sin que toque el logotipo ni la doble línea.
       */}
      <div className="mx-auto flex max-w-5xl flex-wrap items-baseline gap-x-12 gap-y-1 px-4 py-2">
        <Link
          href="/"
          className="inline-flex min-h-11 touch-manipulation items-center rounded-radio-suave text-titulo-m text-tinta hover:text-azul-texto anillo-foco motion-safe:transition-colors motion-safe:duration-150"
        >
          <span translate="no">Argentum</span>
          <span className="sr-only">, portada</span>
        </Link>

        <NavPrincipal />
      </div>

      {/* 7px: dos filetes de 1px con 5 de hueco, como el `Filete` del sistema. */}
      <div aria-hidden="true" className="h-1.75 border-y border-oro" />
    </header>
  );
}
