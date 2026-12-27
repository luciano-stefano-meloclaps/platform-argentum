import Link from "next/link";
import type { Ref } from "react";

import { EtiquetaDeCapitulo } from "../_componentes/etiqueta-de-capitulo.tsx";
import { Icono } from "../iconos.tsx";
import type { EstadoDelMazo } from "./mazo";
import type { TarjetaDelMazo } from "./tarjetas-repaso.datos";

type Props = Readonly<{
  /** El título de la cara que se ve. */
  ref: Ref<HTMLHeadingElement>;
  tarjeta: TarjetaDelMazo;
  /** Con un resultado, la tarjeta muestra el dorso. */
  resultado: EstadoDelMazo["resultado"];
  /** «Tarjeta 2 de 11», para quien no ve la cifra de arriba cuando cambia. */
  posicion: string;
}>;

/* La del resumen lleva una cita entera: con el tamaño del diseño no entraría en la pantalla. */
const AFIRMACION_LARGA = 120;

const CARA =
  "col-start-1 row-start-1 flex min-h-75 min-w-0 flex-col justify-center gap-6 ar-chaflan p-6 backface-hidden md:p-12";
const ROTULO = "font-ar-rotulo text-ar-s font-semibold tracking-ar uppercase";
const TITULO = "scroll-mt-24 rounded-ar font-ar-titulo wrap-break-word anillo-foco";

/**
 * Una tarjeta con sus dos caras. Están las dos siempre, una sobre la otra en la
 * misma celda: así el alto es el de la más larga y no salta al girar. La que no se
 * ve va con `inert`, que la saca del teclado y del lector de pantalla.
 *
 * El dorso lleva `data-tema="oscuro"` porque es `noche` también en el modo claro:
 * así sus colores y su anillo de foco son los que ahí se leen (ADR 0035).
 *
 * Con `prefers-reduced-motion` la cara cambia de golpe, sin girar.
 */
export function Tarjeta({ ref, tarjeta, resultado, posicion }: Props) {
  const { afirmacion, esVerdadera, datoCorrecto, ficha, capitulo } = tarjeta;
  const respondida = resultado !== undefined;
  const esLarga = afirmacion.length > AFIRMACION_LARGA;

  return (
    <div className="perspective-[2400px]">
      <div
        className={`grid grid-cols-1 transform-3d motion-safe:transition-transform motion-safe:duration-600 ${respondida ? "rotate-y-180" : ""}`}
      >
        <div inert={respondida} className={`${CARA} ${capitulo.color.marco}`}>
          <div className="flex flex-wrap items-center gap-3">
            <p className={`${ROTULO} text-ar-celeste-700`}>¿Verdadero o falso?</p>
            <EtiquetaDeCapitulo capitulo={capitulo} />
          </div>
          <h2
            ref={respondida ? undefined : ref}
            tabIndex={-1}
            className={`${TITULO} ${esLarga ? "text-ar-xl leading-ar-titulo text-pretty md:text-ar-2xl" : "text-ar-2xl text-balance md:text-ar-3xl"}`}
          >
            <span className="sr-only">{posicion}. </span>
            {afirmacion}
          </h2>
        </div>

        <div
          inert={!respondida}
          data-tema="oscuro"
          className={`${CARA} rotate-y-180 text-ar-crema before:bg-ar-noche ${capitulo.color.marco}`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <p className={`${ROTULO} text-ar-celeste`}>Respuesta</p>
            <EtiquetaDeCapitulo capitulo={capitulo} sobreNoche />
          </div>
          <h2
            ref={respondida ? ref : undefined}
            tabIndex={-1}
            className={`${TITULO} flex flex-col gap-2`}
          >
            {/* El alto fijo guarda el renglón mientras no hay respuesta. */}
            <span className="flex min-h-8.25 items-center gap-3 text-ar-xl">
              {respondida && <Resultado acerto={resultado === "acierto"} />}
            </span>
            <span className="text-ar-2xl text-balance md:text-ar-3xl">{datoCorrecto}</span>
          </h2>
          <div className="flex flex-col gap-2 border-t border-ar-linea pt-4">
            <p className={`${ROTULO} text-ar-celeste`}>{esVerdadera ? "Afirmación verdadera" : "Afirmación falsa"}</p>
            <p className="wrap-break-word text-pretty italic">{afirmacion}</p>
          </div>
          <Link
            href={ficha.ruta}
            className="touch-manipulation self-start rounded-ar py-3 text-ar-celeste-700 underline underline-offset-4 anillo-foco hover:text-ar-texto motion-safe:transition-colors motion-safe:duration-200"
          >
            Leer la ficha de {ficha.nombre}
          </Link>
        </div>
      </div>
    </div>
  );
}

/** El punto, que no se ve, separa el resultado del dato en el lector de pantalla. */
function Resultado({ acerto }: Readonly<{ acerto: boolean }>) {
  return (
    <>
      <Icono nombre={acerto ? "check" : "arrow-counter-clockwise"} className={`size-5.5 ${acerto ? "text-ar-laurel" : "text-ar-punzo"}`} />
      <span>
        {acerto ? "Acertaste" : "Casi: queda para repasar"}
        <span className="sr-only">. </span>
      </span>
    </>
  );
}
