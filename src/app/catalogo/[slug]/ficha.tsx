import Image from "next/image";

import { BOTON_PRIMARIO } from "../../_componentes/botones.ts";
import { EtiquetaDeCapitulo } from "../../_componentes/etiqueta-de-capitulo.tsx";
import { FileteConRombo } from "../../adornos.tsx";
import type { Capitulo } from "../../capitulos";
import { Icono } from "../../iconos.tsx";
import type { Ficha as DatosDeLaFicha, Retrato as DatosDelRetrato } from "./ficha.datos";

/**
 * La ficha: portada, datos y lectura. No conoce los tipos: qué datos y qué prosa
 * tiene cada uno lo decide `ficha.datos.ts`.
 */
export function Ficha({ ficha }: Readonly<{ ficha: DatosDeLaFicha }>) {
  return (
    <>
      <PortadaDeFicha ficha={ficha} />
      <Datos datos={ficha.datos} />
      <Lectura lectura={ficha.lectura} />
    </>
  );
}

function PortadaDeFicha({ ficha }: Readonly<{ ficha: DatosDeLaFicha }>) {
  const { nombre, resumen, capitulo, numero, retrato } = ficha;

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <EtiquetaDeCapitulo capitulo={capitulo} />
          <p className="font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-texto-suave uppercase">
            Capítulo {capitulo.numero} · N.º {numero}
          </p>
        </div>
        <h1 className="font-ar-titulo text-ar-display text-balance">{nombre}</h1>
        <p className="max-w-[48ch] text-ar-xl text-pretty text-ar-texto-suave italic">{resumen}</p>
        <div className="w-full max-w-75">
          <FileteConRombo />
        </div>
        <a href="#lectura" className={BOTON_PRIMARIO}>
          Empezar a leer
          <Icono nombre="arrow-down" className="size-4.5" />
        </a>
      </div>

      {retrato === undefined ? <SinRetrato capitulo={capitulo} /> : <Retrato retrato={retrato} capitulo={capitulo} />}
    </div>
  );
}

/* El marco del retrato. En una sola columna se limita, para que no ocupe toda la pantalla. */
const ANCHO_DEL_MARCO = "w-full max-md:max-w-100";
const MARCO = "ar-chaflan p-3";

function Retrato({ retrato, capitulo }: Readonly<{ retrato: DatosDelRetrato; capitulo: Capitulo }>) {
  return (
    <figure className={`flex flex-col gap-3 ${ANCHO_DEL_MARCO}`}>
      <div className={`${MARCO} ${capitulo.color.marco}`}>
        {/*
         * Un retrato entero no llena el 4:5. Multiplicado, el blanco de la foto
         * toma el crema de la ventana y no se ve dónde termina. En alto contraste
         * no se multiplica: sobre el negro del sistema, la foto desaparecería.
         *
         * El color del texto es el del texto alternativo, que se ve si la foto no
         * carga. `next/image` lo pone transparente, y el `inherit` lo devuelve.
         */}
        <div
          className={`relative isolate aspect-4/5 ${retrato.entero ? "bg-ar-crema text-ar-noche" : "bg-ar-noche text-ar-crema"}`}
        >
          <Image
            src={retrato.ruta}
            alt={retrato.textoAlternativo}
            fill
            loading="eager"
            fetchPriority="high"
            // Un retrato cuadrado que llena el 4:5 se dibuja un 25% más ancho que el marco.
            sizes="(min-width: 1228px) 660px, (min-width: 768px) 62vw, (min-width: 448px) 500px, 120vw"
            style={{ color: "inherit" }}
            className={retrato.entero ? "object-contain mix-blend-multiply forced-colors:mix-blend-normal" : "object-cover"}
          />
        </div>
      </div>
      <figcaption className="text-ar-s text-pretty text-ar-texto-suave italic">
        {retrato.credito} {retrato.licencia}.
      </figcaption>
    </figure>
  );
}

/**
 * El ícono del capítulo en el lugar del retrato. Es un adorno, porque el capítulo
 * ya está escrito en la etiqueta: por eso en celular el marco es más bajo.
 */
function SinRetrato({ capitulo }: Readonly<{ capitulo: Capitulo }>) {
  return (
    <div aria-hidden="true" className={`${MARCO} ${ANCHO_DEL_MARCO} ${capitulo.color.marco}`}>
      <div
        className={`grid aspect-3/2 place-items-center md:aspect-4/5 ${capitulo.color.texto} ${capitulo.color.tinte}`}
      >
        <Icono nombre={capitulo.icono} className="size-20 lg:size-32" />
      </div>
    </div>
  );
}

/**
 * El primero va al doble de ancho, porque es el que puede ocupar varios
 * renglones. Las líneas entre celdas son el fondo, que asoma por el `gap`: sin
 * año de muerte, la última celda se estira para no dejarlo a la vista.
 */
function Datos({ datos }: Readonly<{ datos: DatosDeLaFicha["datos"] }>) {
  return (
    <section aria-labelledby="titulo-datos">
      <h2 id="titulo-datos" className="sr-only">
        Datos
      </h2>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-ar-marco border border-ar-linea bg-ar-linea md:grid-cols-4">
        {datos.map(({ etiqueta, valor }) => (
          <div
            key={etiqueta}
            className="flex flex-col gap-2 bg-ar-tarjeta p-6 first:col-span-2 nth-2:last:col-span-2"
          >
            <dt className="font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase">
              {etiqueta}
            </dt>
            <dd className="font-ar-titulo text-ar-xl leading-ar-titulo text-pretty">{valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/**
 * Centrada, porque el costado que el diseño pone a la derecha todavía no está. Si
 * vuelve (#279), la columna vuelve a la izquierda.
 *
 * Recibe el foco de «Empezar a leer», para que el teclado y el lector de pantalla
 * sigan desde acá. No lleva anillo: no se opera, y rodearía todo el texto.
 */
function Lectura({ lectura }: Readonly<{ lectura: DatosDeLaFicha["lectura"] }>) {
  return (
    <article
      id="lectura"
      tabIndex={-1}
      aria-label="Lectura"
      className="mx-auto flex max-w-[68ch] scroll-mt-6 flex-col gap-6 outline-none"
    >
      {lectura.map(({ titulo, parrafos }, indice) => (
        <section key={titulo} className="flex flex-col gap-6">
          {indice > 0 && <div aria-hidden="true" className="ar-filete w-50" />}
          <h2 className="font-ar-titulo text-ar-3xl text-balance">{titulo}</h2>
          {parrafos.map((parrafo, numero) => (
            <p
              key={numero}
              className="text-ar-l leading-ar-lectura text-pretty md:text-justify md:hyphens-auto md:[hyphenate-limit-chars:7_3_3]"
            >
              {parrafo}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
