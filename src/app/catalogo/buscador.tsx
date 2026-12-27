"use client";

import { useId, useRef, type SubmitEvent } from "react";

import { Icono } from "../iconos.tsx";

type Props = Readonly<{
  valor: string;
  alCambiar: (valor: string) => void;
  /** Cuántas fichas quedaron a la vista. */
  cantidad: number;
}>;

/**
 * El buscador del catálogo: una línea, con su lupa a la izquierda.
 *
 * En pantalla táctil el texto va en 18px y no en 15, porque iOS agranda la página
 * entera al tocar un campo de menos de 16.
 */
export function Buscador({ valor, alCambiar, cantidad }: Props) {
  const id = useId();
  const entrada = useRef<HTMLInputElement>(null);

  /**
   * Enter no busca nada, porque la lista ya se filtró al escribir. En una
   * pantalla táctil cierra el teclado, que tapa los resultados; con un teclado
   * de verdad, el foco sigue en el campo.
   */
  function confirmar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (window.matchMedia("(pointer: coarse)").matches) entrada.current?.blur();
  }

  return (
    <form onSubmit={confirmar} className="relative w-full sm:w-80">
      <label htmlFor={id} className="sr-only">
        Buscar una ficha
      </label>
      <Icono
        nombre="magnifying-glass"
        className="pointer-events-none absolute top-1/2 left-0 size-4.5 -translate-y-1/2 text-ar-texto-suave"
      />
      {/* La cruz que dibuja el navegador es chica y no está en todos: va la de abajo. */}
      <input
        ref={entrada}
        id={id}
        type="search"
        name="busqueda"
        placeholder="Buscá un tema, un prócer, un lugar…"
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        value={valor}
        onChange={(evento) => {
          alCambiar(evento.target.value);
        }}
        className={`block min-h-11 w-full appearance-none border-b border-ar-texto-suave bg-transparent pl-7.5 font-ar-texto text-ar-m text-ar-texto italic anillo-foco placeholder:text-ar-m placeholder:text-ar-texto-suave placeholder:opacity-100 pointer-coarse:text-ar-l [&::-webkit-search-cancel-button]:hidden ${valor === "" ? "" : "pr-30"}`}
      />
      {/*
       * Siempre está, para que el lector de pantalla anuncie el cambio. A la vista,
       * solo al buscar: sin búsqueda ya lo dicen los filtros.
       */}
      <p
        role="status"
        className={
          valor.trim() === ""
            ? "sr-only"
            : "pointer-events-none absolute top-1/2 right-14 -translate-y-1/2 text-ar-s text-ar-texto-suave italic"
        }
      >
        {`${cantidad} ${cantidad === 1 ? "ficha" : "fichas"}`}
      </p>
      {valor !== "" && (
        <button
          type="button"
          aria-label="Borrar la búsqueda"
          onClick={() => {
            alCambiar("");
            // Este botón desaparece con el texto: sin esto, el foco se pierde.
            entrada.current?.focus();
          }}
          className="absolute top-0 right-0 grid size-11 cursor-pointer touch-manipulation place-items-center rounded-ar text-ar-texto-suave anillo-foco hover:text-ar-celeste-700 motion-safe:transition-colors motion-safe:duration-200"
        >
          <Icono nombre="x" className="size-4.5" />
        </button>
      )}
    </form>
  );
}
