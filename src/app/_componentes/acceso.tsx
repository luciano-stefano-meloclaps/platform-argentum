import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { FileteConRombo } from "../adornos.tsx";
import { Barra } from "../barra.tsx";
import { BotonContinuarConGoogle } from "../boton-continuar-con-google.tsx";
import { Icono } from "../iconos.tsx";

const RUTAS = [
  { ruta: "/ingresar", etiqueta: "Ingresar" },
  { ruta: "/registrarse", etiqueta: "Crear cuenta" },
] as const;

type Ruta = (typeof RUTAS)[number]["ruta"];

type Panel = Readonly<{
  rotulo: string;
  titulo: string;
  bajada: string;
  /** Solo lo que la cuenta da hoy: no guarda avance, puntos ni racha (ADR 0031). */
  ventajas: readonly Readonly<{ icono: ComponentProps<typeof Icono>["nombre"]; titulo: string; detalle: string }>[];
}>;

type Props = Readonly<{
  /** La que se está viendo. */
  ruta: Ruta;
  panel: Panel;
  titulo: string;
  bajada: string;
  /** El enlace del pie a la otra ruta. */
  pie: Readonly<{ pregunta: string; enlace: string; ruta: Ruta }>;
  /** El formulario. */
  children: ReactNode;
}>;

/**
 * La pantalla de acceso (ticket #275), que comparten `/ingresar` y
 * `/registrarse`: a la izquierda el panel de presentación y a la derecha el
 * formulario. En celular el panel va arriba y es solo el título y la bajada: con
 * las ventajas, el formulario empezaría fuera de la pantalla.
 */
export function Acceso({ ruta, panel, titulo, bajada, pie, children }: Props) {
  return (
    <div className="ar-pantalla">
      <div className="mx-auto flex max-w-295 flex-col gap-6 p-6">
        <header>
          <Barra />
        </header>
        <main
          id="contenido"
          className="grid overflow-hidden rounded-ar-marco border border-ar-linea max-md:-mx-3 md:mb-6 md:grid-cols-2"
        >
          <Presentacion panel={panel} />

          <section
            aria-labelledby="titulo-formulario"
            className="flex min-w-0 flex-col gap-8 bg-ar-superficie px-[clamp(--spacing(6),4vw,--spacing(12))] py-8 md:py-12"
          >
            <CambioDeRuta actual={ruta} />

            <div className="flex flex-col gap-2">
              <h2 id="titulo-formulario" className="font-ar-titulo text-ar-3xl">
                {titulo}
              </h2>
              <p className="text-ar-texto-suave italic">{bajada}</p>
            </div>

            {children}

            <div className="flex flex-col gap-4">
              <div aria-hidden="true" className="flex items-center gap-4 text-ar-texto-suave">
                <span className="h-px flex-1 bg-ar-linea" />
                <span className="font-ar-rotulo text-ar-s font-semibold tracking-ar uppercase">o</span>
                <span className="h-px flex-1 bg-ar-linea" />
              </div>
              <BotonContinuarConGoogle />
            </div>

            <p className="flex flex-wrap items-center gap-x-1.5 border-t border-ar-filete-oro pt-2 text-ar-texto-suave">
              {pie.pregunta}
              <Link
                href={pie.ruta}
                className="flex min-h-11 touch-manipulation items-center rounded-ar text-ar-oro-700 underline decoration-ar-oro underline-offset-4 anillo-foco hover:decoration-ar-oro-700 hover:decoration-2"
              >
                {pie.enlace}
              </Link>
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}

/**
 * El sol va apoyado en la línea celeste del marco, detrás de las ventajas: lo que
 * le pasa por delante va en `ar-texto`, porque el texto suave ahí no llega a AA.
 */
function Presentacion({ panel }: Readonly<{ panel: Panel }>) {
  return (
    <div className="relative flex min-w-0 flex-col gap-6 overflow-hidden bg-ar-tarjeta px-[clamp(--spacing(8),4vw,--spacing(12))] pt-10 pb-20 md:min-h-140 md:py-12">
      <div aria-hidden="true" className="ar-marco max-md:inset-2" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-3.75 ar-sol w-45 text-ar-filete-oro-tenue md:right-14 md:bottom-4.75 md:w-57.5"
      />
      <p className="relative flex items-center gap-3 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-oro-700 uppercase">
        <span aria-hidden="true" className="ar-raya" />
        {panel.rotulo}
      </p>
      <h1 className="relative font-ar-titulo text-ar-display text-balance">{panel.titulo}</h1>
      <p className="relative max-w-95 text-ar-xl text-pretty text-ar-texto-suave italic">{panel.bajada}</p>
      <div className="relative max-w-80 max-md:hidden">
        <FileteConRombo />
      </div>
      <ul className="relative mt-auto flex flex-col gap-4 max-md:hidden">
        {panel.ventajas.map((ventaja) => (
          <li key={ventaja.titulo} className="flex items-start gap-3">
            <span className="mt-0.5 grid size-6.5 shrink-0 place-items-center rounded-full border border-ar-filete-oro text-ar-oro-700">
              <Icono nombre={ventaja.icono} className="size-3.75" />
            </span>
            <div>
              <p className="font-ar-titulo text-ar-xl leading-ar-titulo">{ventaja.titulo}</p>
              <p className="text-pretty">{ventaja.detalle}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Tiene forma de pestañas, pero son dos enlaces: cada formulario es una página.
 * La actual va además subrayada, como en la barra, para que no se distinga solo
 * por el color.
 *
 * Van parejos mientras entren. A 320px el más largo toma un poco más de lugar
 * (`min-w-max`), para no partirse en dos renglones.
 */
function CambioDeRuta({ actual }: Readonly<{ actual: Ruta }>) {
  return (
    <nav aria-label="Acceso">
      <ul className="flex flex-wrap rounded-ar border border-ar-oro-700">
        {RUTAS.map(({ ruta, etiqueta }) => (
          <li key={ruta} className="min-w-max flex-1">
            <Link
              href={ruta}
              aria-current={ruta === actual ? "page" : undefined}
              className="flex min-h-12 touch-manipulation items-center justify-center rounded-ar-s px-2 font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-texto-suave uppercase decoration-1 underline-offset-8 anillo-foco hover:text-ar-oro-700 aria-[current=page]:bg-ar-oro-100 aria-[current=page]:text-ar-oro-700 aria-[current=page]:underline motion-safe:transition-colors motion-safe:duration-200"
            >
              {etiqueta}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
