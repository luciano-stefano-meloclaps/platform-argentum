"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, type MouseEvent, type MouseEventHandler, type Ref } from "react";

import { BOTON_PRIMARIO, BOTON_SECUNDARIO } from "../_componentes/botones.ts";
import { esDobleToque } from "../_componentes/doble-toque.ts";
import { EstadoVacio } from "../_componentes/estado-vacio.tsx";
import { FileteConSol } from "../adornos.tsx";
import { Icono } from "../iconos.tsx";
import {
  largoDeLaPartida,
  PARTIDA_SIN_EMPEZAR,
  reducirPartida,
  sortearPartida,
  type AccionDeLaPartida,
} from "./partida.ts";
import { Pregunta } from "./pregunta.tsx";
import type { DatosDelQuiz } from "./quiz.datos";

/**
 * La partida entera, en una sola pantalla: la entrada, las preguntas y el
 * resultado. El título queda al costado, o arriba en celular, y el panel cambia.
 *
 * Es de cliente porque todo depende de lo respondido, que vive solo en la memoria
 * de la pestaña. **El sorteo se hace al tocar «Empezar»**, y no al dibujar la
 * pantalla: así el HTML del build y el primer dibujo del navegador son iguales
 * (ADR 0016, Regla 5).
 */
export function Quiz({ quiz }: Readonly<{ quiz: DatosDelQuiz }>) {
  const [estado, despachar] = useReducer(reducirPartida, PARTIDA_SIN_EMPEZAR);
  const { preguntas, indice, aciertos, elegida } = estado;
  const pregunta = preguntas[indice];
  const empezo = preguntas.length > 0;

  /*
   * El botón que se toca desaparece o se apaga en cada paso, y el foco se
   * perdería. Va al título de lo que aparece —el enunciado, la devolución o el
   * resultado—, que además es lo que el lector de pantalla tiene que leer.
   */
  const titulo = useRef<HTMLHeadingElement>(null);
  const estadoAnterior = useRef(estado);
  useEffect(() => {
    if (estadoAnterior.current === estado) return;
    estadoAnterior.current = estado;
    titulo.current?.focus();
  }, [estado]);

  const ultimoToque = useRef<number>(undefined);
  function avanzar(evento: MouseEvent, accion: AccionDeLaPartida) {
    if (esDobleToque(ultimoToque.current, evento)) return;
    ultimoToque.current = evento.timeStamp;
    despachar(accion);
  }

  function empezar(evento: MouseEvent) {
    avanzar(evento, { tipo: "empezar", preguntas: sortearPartida(quiz, Math.random) });
  }

  if (quiz.preguntas.length === 0) {
    return (
      <>
        <h1 className="font-ar-titulo text-ar-display">Quiz</h1>
        <EstadoVacio titulo="Todavía no hay preguntas para jugar.">
          Salen de las fichas publicadas, y por ahora no alcanzan. Volvé a pasar más adelante.
        </EstadoVacio>
      </>
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-x-18 gap-y-6 md:gap-y-12 lg:grid-cols-2">
      <div className="flex flex-col gap-6 lg:sticky lg:top-6">
        <h1 className="font-ar-titulo text-ar-display text-balance">Quiz</h1>
        {/* En celular, durante la partida, el lugar es para la pregunta. */}
        <p
          className={`max-w-[28em] text-ar-l leading-ar-lectura text-pretty text-ar-texto-suave ${empezo ? "max-lg:hidden" : ""}`}
        >
          Las preguntas salen de las fichas del catálogo. Si le errás a una, te contamos la respuesta y dónde leer más.
        </p>
      </div>

      {/* El color del panel es el del capítulo de la pregunta; sin pregunta, el celeste de los rótulos. */}
      <div
        className={`rounded-ar bg-ar-tarjeta p-4 shadow-ar ar-doble-filete sm:p-8 ${pregunta?.capitulo.color.texto ?? "text-ar-celeste-700"}`}
      >
        <div className="flex flex-col gap-6 text-ar-texto">
          {pregunta !== undefined ? (
            <Pregunta
              ref={titulo}
              pregunta={pregunta}
              numero={indice + 1}
              total={preguntas.length}
              elegida={elegida}
              alResponder={(evento, opcion) => {
                avanzar(evento, { tipo: "responder", opcion });
              }}
              alSeguir={(evento) => {
                avanzar(evento, { tipo: "siguiente" });
              }}
            />
          ) : empezo ? (
            <Resultado ref={titulo} aciertos={aciertos} total={preguntas.length} alVolverAJugar={empezar} />
          ) : (
            <Entrada total={largoDeLaPartida(quiz)} alEmpezar={empezar} />
          )}
        </div>
      </div>
    </div>
  );
}

function Entrada({ total, alEmpezar }: Readonly<{ total: number; alEmpezar: MouseEventHandler }>) {
  return (
    <>
      <h2 className="font-ar-titulo text-ar-3xl text-balance">
        Una partida de {total} {total === 1 ? "pregunta" : "preguntas"}
      </h2>
      <p className="text-ar-l text-pretty">Cada una tiene cuatro opciones y una sola es la correcta. Tomate tu tiempo.</p>
      <button type="button" onClick={alEmpezar} className={`${BOTON_PRIMARIO} max-sm:w-full sm:self-start`}>
        Empezar
        <Icono nombre="arrow-right" className="size-4.5" />
      </button>
    </>
  );
}

function Resultado({
  ref,
  aciertos,
  total,
  alVolverAJugar,
}: Readonly<{ ref: Ref<HTMLHeadingElement>; aciertos: number; total: number; alVolverAJugar: MouseEventHandler }>) {
  return (
    <>
      <FileteConSol />
      <h2
        ref={ref}
        tabIndex={-1}
        className="scroll-mt-24 rounded-ar text-center font-ar-titulo text-ar-4xl text-balance lining-nums anillo-foco"
      >
        Acertaste {aciertos} de {total}
      </h2>
      <p className="text-center text-ar-l text-pretty">
        {aciertos === total
          ? "No se te escapó ninguna."
          : "Lo que falta está en las fichas. Leelas y probá otra vez."}
      </p>
      <div className="flex flex-col gap-3 sm:self-center">
        <button type="button" onClick={alVolverAJugar} className={BOTON_PRIMARIO}>
          <Icono nombre="arrow-counter-clockwise" className="size-4.5" />
          Jugar otra vez
        </button>
        <Link href="/catalogo" className={BOTON_SECUNDARIO}>
          Ver el catálogo
        </Link>
      </div>
    </>
  );
}
