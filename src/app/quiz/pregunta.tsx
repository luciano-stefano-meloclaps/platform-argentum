import Link from "next/link";
import type { MouseEvent, MouseEventHandler, Ref } from "react";

import { BOTON_PRIMARIO } from "../_componentes/botones.ts";
import { EtiquetaDeCapitulo } from "../_componentes/etiqueta-de-capitulo.tsx";
import { Icono } from "../iconos.tsx";
import type { PreguntaDelQuiz } from "./quiz.datos";

type Props = Readonly<{
  /** El enunciado; una vez respondida, la devolución. */
  ref: Ref<HTMLHeadingElement>;
  pregunta: PreguntaDelQuiz;
  /** Desde 1. */
  numero: number;
  total: number;
  /** Con una elegida se muestra la devolución. */
  elegida: string | undefined;
  alResponder: (evento: MouseEvent, opcion: string) => void;
  alSeguir: MouseEventHandler;
}>;

/* La del resumen lleva una cita entera: al tamaño del diseño no entraría en la pantalla. */
const ENUNCIADO_LARGO = 120;

const LETRAS = ["A", "B", "C", "D"];

/* El borde de una opción informa que se puede tocar: `linea` no alcanza el contraste (ADR 0035). */
const OPCION = {
  libre: { caja: "border-ar-texto-suave bg-ar-fondo", icono: undefined, color: "", estado: undefined },
  acierto: { caja: "border-ar-laurel bg-ar-laurel-100", icono: "check", color: "text-ar-laurel", estado: "la correcta" },
  error: { caja: "border-ar-punzo bg-ar-punzo-100", icono: "arrow-bend-up-left", color: "text-ar-punzo", estado: "tu respuesta" },
} as const;

/**
 * Una pregunta con sus cuatro opciones y, al responder, la devolución debajo.
 *
 * Antes de responder no se nombra la ficha ni se enlaza: puede ser la respuesta.
 */
export function Pregunta({ ref, pregunta, numero, total, elegida, alResponder, alSeguir }: Props) {
  const { enunciado, opciones, correcta, datoCorrecto, ficha, capitulo } = pregunta;
  const respondida = elegida !== undefined;
  const acerto = elegida === correcta;

  function estadoDe(opcion: string): keyof typeof OPCION {
    if (!respondida) return "libre";
    if (opcion === correcta) return "acierto";
    return opcion === elegida ? "error" : "libre";
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p
          aria-hidden="true"
          className="font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase tabular-nums lining-nums"
        >
          Pregunta {numero} de {total}
        </p>
        <EtiquetaDeCapitulo capitulo={capitulo} />
      </div>

      <Avance numero={numero} total={total} />

      <h2
        id="enunciado"
        ref={respondida ? undefined : ref}
        tabIndex={-1}
        className={`scroll-mt-24 rounded-ar font-ar-titulo wrap-break-word anillo-foco ${enunciado.length > ENUNCIADO_LARGO ? "text-ar-xl leading-ar-titulo text-pretty md:text-ar-2xl" : "text-ar-2xl text-balance md:text-ar-3xl"}`}
      >
        <span className="sr-only">
          Pregunta {numero} de {total}.{" "}
        </span>
        {enunciado}
      </h2>

      <div role="group" aria-labelledby="enunciado" className="flex flex-col gap-3">
        {opciones.map((opcion, i) => {
          const { caja, icono, color, estado } = OPCION[estadoDe(opcion)];

          return (
            <button
              key={opcion}
              type="button"
              disabled={respondida}
              onClick={(evento) => {
                alResponder(evento, opcion);
              }}
              className={`flex min-h-12 touch-manipulation items-center gap-4 rounded-ar border px-4 py-3 text-left text-ar-texto anillo-foco enabled:cursor-pointer enabled:hover:border-ar-celeste-700 enabled:hover:bg-ar-celeste-100 enabled:hover:text-ar-celeste-700 motion-safe:transition-colors motion-safe:duration-200 ${caja}`}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-ar-pill border border-current font-ar-titulo leading-ar-display">
                {LETRAS[i]}
              </span>
              <span className="min-w-0 flex-1 wrap-break-word">
                <span className="sr-only">: </span>
                {opcion}
                {estado !== undefined && <span className="sr-only">, {estado}</span>}
              </span>
              {icono !== undefined && <Icono nombre={icono} className={`size-4.5 ${color}`} />}
            </button>
          );
        })}
      </div>

      {respondida && (
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div className="flex flex-col">
            {/* El margen de abajo es para que, al llevar el foco, también entre «Siguiente». */}
            <h3
              ref={ref}
              tabIndex={-1}
              className={`flex scroll-mb-40 items-center gap-3 rounded-ar text-ar-l italic anillo-foco ${acerto ? "text-ar-laurel" : "text-ar-punzo"}`}
            >
              <Icono nombre={acerto ? "check" : "arrow-bend-up-left"} className="size-5.5" />
              <span>
                {acerto ? "¡Bien!" : "Casi."} {datoCorrecto}
              </span>
            </h3>
            <Link
              href={ficha.ruta}
              className="touch-manipulation self-start rounded-ar py-3 text-ar-celeste-700 underline underline-offset-4 anillo-foco hover:text-ar-texto motion-safe:transition-colors motion-safe:duration-200"
            >
              Leer la ficha de {ficha.nombre}
            </Link>
          </div>
          <button type="button" onClick={alSeguir} className={`${BOTON_PRIMARIO} max-sm:w-full`}>
            {numero < total ? "Siguiente" : "Ver el resultado"}
            <Icono nombre="arrow-right" className="size-4.5" />
          </button>
        </div>
      )}
    </>
  );
}

/** La doble línea del diseño, en celeste hasta la pregunta actual. Es un adorno: la cifra está escrita arriba. */
function Avance({ numero, total }: Readonly<{ numero: number; total: number }>) {
  return (
    <div aria-hidden="true" className="flex h-1.25">
      <div style={{ flexGrow: numero }} className="border-y border-ar-celeste" />
      <div style={{ flexGrow: total - numero }} className="border-y border-ar-linea" />
    </div>
  );
}
