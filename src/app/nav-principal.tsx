"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";

/**
 * `segmento` es la carpeta de la pantalla en `src/app`, y también su dirección.
 *
 * `vistaPrevia` marca una pantalla que todavía muestra datos simulados
 * (`docs/decisiones-menores.md` §10). El rótulo se quita en el mismo ticket en
 * que la pantalla pase a leer datos reales.
 */
const DESTINOS = [
  { etiqueta: "Catálogo", segmento: "catalogo", vistaPrevia: false },
  { etiqueta: "Tarjetas", segmento: "tarjetas", vistaPrevia: true },
  { etiqueta: "Quiz", segmento: "quiz", vistaPrevia: true },
] as const;

/*
 * El subrayado va en la palabra y no al pie del ítem, para que quede pegado a
 * ella también cuando abajo está «vista previa». Es `text-decoration` y no un
 * borde transparente: en alto contraste de Windows ese borde se ve, y los tres
 * destinos parecerían activos.
 */
const clasesPalabra =
  "text-ui underline-offset-6 decoration-2 motion-safe:transition-colors motion-safe:duration-150";
const clasesReposo =
  "text-tinta group-hover:text-azul-texto group-hover:underline group-hover:decoration-linea-fuerte";
const clasesActivo = "text-azul-texto underline decoration-azul-texto";

/**
 * Los destinos de la barra. Es de cliente solo para marcar la sección activa.
 *
 * La sección sale de los segmentos de la ruta y no de `usePathname`. En
 * `/catalogo/<slug inexistente>` el HTML es el del 404, sin sección, pero la
 * dirección empieza con `/catalogo`: el navegador calcularía otra cosa que el
 * servidor, y «Catálogo» quedaría sin marcar al ir de ahí al catálogo.
 *
 * `aria-current` es `"page"` en la pantalla del destino y `"true"` en las que
 * cuelgan de ella: en la ficha de un prócer, «Catálogo» es la sección, no la
 * página actual.
 *
 * No muestra ni consulta la sesión: el MVP no tiene cuentas (ADR 0031). Cuando
 * entren, vuelve como fija el ADR 0020; la versión que ya lo hacía está en el
 * historial de este archivo (#120).
 */
export function NavPrincipal() {
  const [seccion, pantallaInterior] = useSelectedLayoutSegments();

  return (
    <nav aria-label="Principal" className="w-full sm:w-auto">
      <ul className="flex flex-wrap gap-x-8">
        {DESTINOS.map(({ etiqueta, segmento, vistaPrevia }) => {
          const activo = segmento === seccion;

          return (
            <li key={segmento}>
              <Link
                href={`/${segmento}`}
                aria-current={activo ? (pantallaInterior === undefined ? "page" : "true") : undefined}
                className="group flex min-h-11 min-w-11 touch-manipulation flex-col items-start rounded-radio-suave py-3 anillo-foco"
              >
                <span className={`${clasesPalabra} ${activo ? clasesActivo : clasesReposo}`}>{etiqueta}</span>
                {vistaPrevia && (
                  <>
                    {/* La pausa del lector de pantalla: «Tarjetas, vista previa». */}
                    <span className="sr-only">, </span>
                    <span className="mt-1 text-ui-s text-tinta-suave">vista previa</span>
                  </>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
