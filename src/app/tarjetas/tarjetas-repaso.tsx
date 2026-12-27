"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, type MouseEvent, type MouseEventHandler, type Ref } from "react";

import { BOTON_NEUTRO_CHICO, BOTON_PRIMARIO, BOTON_SECUNDARIO } from "../_componentes/botones.ts";
import { esDobleToque } from "../_componentes/doble-toque.ts";
import { EstadoVacio } from "../_componentes/estado-vacio.tsx";
import { FileteConSol } from "../adornos.tsx";
import { Icono } from "../iconos.tsx";
import { estadoInicialDelMazo, reducirMazo, type AccionDelMazo } from "./mazo.ts";
import { Tarjeta } from "./tarjeta.tsx";
import type { TarjetaDelMazo } from "./tarjetas-repaso.datos";

/* En celular, los botones de la mesa ocupan el renglón entero, o la mitad si entran los dos. */
const BOTON_DE_LA_MESA = "min-w-44 max-sm:flex-1";

/**
 * El recorrido del mazo: la mesa, con la tarjeta y sus botones, y el recuento al
 * costado. En celular el recuento va debajo.
 *
 * Es de cliente porque todo depende de qué tarjeta toca y de lo respondido, que
 * vive solo en la memoria de la pestaña.
 */
export function TarjetasRepaso({ tarjetas }: Readonly<{ tarjetas: TarjetaDelMazo[] }>) {
  const [estado, despachar] = useReducer(reducirMazo, tarjetas.length, estadoInicialDelMazo);
  const { indice, total, aciertos, paraRepasar, resultado } = estado;
  const tarjeta = tarjetas[indice];

  /*
   * El botón que se toca desaparece en cada paso, y el foco se perdería. Va al
   * título de lo que aparece —la afirmación, la respuesta o el cierre—, que
   * además es lo que el lector de pantalla tiene que leer.
   */
  const titulo = useRef<HTMLHeadingElement>(null);
  const estadoAnterior = useRef(estado);
  useEffect(() => {
    if (estadoAnterior.current === estado) return;
    estadoAnterior.current = estado;
    titulo.current?.focus();
  }, [estado]);

  const ultimoToque = useRef<number>(undefined);
  function avanzar(evento: MouseEvent, accion: AccionDelMazo) {
    if (esDobleToque(ultimoToque.current, evento)) return;
    ultimoToque.current = evento.timeStamp;
    despachar(accion);
  }

  function empezarDeNuevo(evento: MouseEvent) {
    avanzar(evento, { tipo: "reiniciar" });
  }

  const rotulo = (
    <h1 className="flex items-center gap-3 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase">
      <span aria-hidden="true" className="ar-raya" />
      Tarjetas de repaso
    </h1>
  );

  if (total === 0) {
    return (
      <>
        {rotulo}
        <EstadoVacio titulo="Todavía no hay tarjetas para repasar.">
          Salen de las fichas publicadas. Volvé a pasar más adelante.
        </EstadoVacio>
      </>
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_--spacing(80)]">
      <div className="flex flex-col gap-6">
        <div className="flex justify-between gap-x-4 gap-y-2 max-sm:flex-col sm:items-center">
          {rotulo}
          <p className="font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-texto-suave uppercase tabular-nums lining-nums">
            Tarjeta {Math.min(indice + 1, total)} de {total}
          </p>
        </div>

        <Avance respondidas={aciertos + paraRepasar} total={total} />

        {tarjeta === undefined ? (
          <MazoTerminado ref={titulo} aciertos={aciertos} total={total} alEmpezarDeNuevo={empezarDeNuevo} />
        ) : (
          <>
            {/* Con `key`, la siguiente aparece de frente. Sin él, la misma tarjeta giraría de vuelta y mostraría el dorso nuevo. */}
            <Tarjeta
              key={tarjeta.id}
              ref={titulo}
              tarjeta={tarjeta}
              resultado={resultado}
              posicion={`Tarjeta ${indice + 1} de ${total}`}
            />

            <div className="flex flex-wrap gap-3">
              {resultado === undefined ? (
                // Iguales a propósito: ni el color ni un ícono pueden sugerir cuál es la correcta.
                <>
                  <button
                    type="button"
                    onClick={(evento) => {
                      avanzar(evento, { tipo: "responder", elegido: true, esVerdadera: tarjeta.esVerdadera });
                    }}
                    className={`${BOTON_SECUNDARIO} ${BOTON_DE_LA_MESA}`}
                  >
                    Verdadero
                  </button>
                  <button
                    type="button"
                    onClick={(evento) => {
                      avanzar(evento, { tipo: "responder", elegido: false, esVerdadera: tarjeta.esVerdadera });
                    }}
                    className={`${BOTON_SECUNDARIO} ${BOTON_DE_LA_MESA}`}
                  >
                    Falso
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={(evento) => {
                    avanzar(evento, { tipo: "siguiente" });
                  }}
                  className={`${BOTON_PRIMARIO} ${BOTON_DE_LA_MESA}`}
                >
                  {indice + 1 < total ? "Siguiente" : "Terminar"}
                  <Icono nombre="arrow-right" className="size-4.5" />
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <aside
        aria-labelledby="titulo-recuento"
        className="flex flex-col gap-4 rounded-ar-marco border border-ar-linea bg-ar-tarjeta p-6 lg:sticky lg:top-6"
      >
        <h2
          id="titulo-recuento"
          className="font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase"
        >
          Recuento
        </h2>
        <dl className="flex flex-col gap-4">
          <Contador nombre="Aciertos" cantidad={aciertos} color="text-ar-laurel" />
          <Contador nombre="Para repasar" cantidad={paraRepasar} color="text-ar-punzo" />
        </dl>
        {/* Al terminar, ese botón es el principal y está en la mesa. */}
        {tarjeta !== undefined && (
          <button type="button" onClick={empezarDeNuevo} className={BOTON_NEUTRO_CHICO}>
            <Icono nombre="arrow-counter-clockwise" className="size-4.5" />
            Empezar de nuevo
          </button>
        )}
      </aside>
    </div>
  );
}

/** Un tramo por tarjeta. Es un adorno: la cifra está escrita arriba. */
function Avance({ respondidas, total }: Readonly<{ respondidas: number; total: number }>) {
  return (
    <div aria-hidden="true" className="flex gap-1">
      {Array.from({ length: total }, (_, indice) => (
        <span key={indice} className={`h-1 min-w-0 flex-1 ${indice < respondidas ? "bg-ar-oro" : "bg-ar-linea"}`} />
      ))}
    </div>
  );
}

function Contador({ nombre, cantidad, color }: Readonly<{ nombre: string; cantidad: number; color: string }>) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-ar-linea pb-3">
      <dt className="text-ar-texto-suave">{nombre}</dt>
      <dd className={`font-ar-titulo text-ar-2xl leading-ar-display tabular-nums lining-nums ${color}`}>{cantidad}</dd>
    </div>
  );
}

function MazoTerminado({
  ref,
  aciertos,
  total,
  alEmpezarDeNuevo,
}: Readonly<{ ref: Ref<HTMLHeadingElement>; aciertos: number; total: number; alEmpezarDeNuevo: MouseEventHandler }>) {
  return (
    <>
      <section
        aria-labelledby="titulo-cierre"
        className="flex min-h-75 flex-col items-center justify-center gap-6 rounded-ar-marco border-ar-oro bg-ar-tarjeta p-6 text-center ar-doble-filete outline-ar-filete-oro md:p-12"
      >
        <div className="w-full max-w-75">
          <FileteConSol />
        </div>
        <h2
          id="titulo-cierre"
          ref={ref}
          tabIndex={-1}
          className="rounded-ar font-ar-titulo text-ar-3xl text-balance anillo-foco"
        >
          Terminaste el mazo
        </h2>
        <p className="text-ar-l text-pretty">
          {aciertos === total
            ? `Las acertaste todas: ${aciertos} de ${total}.`
            : `Acertaste ${aciertos} de ${total}. Volvé a las fichas y probá otra vez.`}
        </p>
      </section>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={alEmpezarDeNuevo} className={`${BOTON_PRIMARIO} max-sm:w-full`}>
          <Icono nombre="arrow-counter-clockwise" className="size-4.5" />
          Empezar de nuevo
        </button>
        <Link href="/catalogo" className={`${BOTON_SECUNDARIO} max-sm:w-full`}>
          Ver el catálogo
        </Link>
      </div>
    </>
  );
}
