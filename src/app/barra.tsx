import Link from "next/link";

/**
 * `vistaPrevia` marca una pantalla que todavía muestra datos simulados
 * (`docs/decisiones-menores.md` §10). La nota se quita en el mismo ticket en que
 * la pantalla pase a leer datos reales.
 */
const DESTINOS = [
  { seccion: "catalogo", etiqueta: "Catálogo", vistaPrevia: false },
  { seccion: "tarjetas", etiqueta: "Tarjetas", vistaPrevia: true },
  { seccion: "quiz", etiqueta: "Quiz", vistaPrevia: true },
] as const;

export type UbicacionEnLaBarra = Readonly<{
  /** El destino que queda marcado. Sin él no se marca ninguno, como en la portada o el 404. */
  seccion?: (typeof DESTINOS)[number]["seccion"];
  /** La pantalla cuelga de esa sección pero no es ella: la ficha, el resultado del quiz. */
  interior?: boolean;
}>;

const transicion = "motion-safe:transition-colors motion-safe:duration-200";

/*
 * El subrayado queda 8px debajo de la palabra, como en el diseño; el número se
 * cuenta desde la línea base. En celular se acerca, porque abajo va la nota. Es
 * `text-decoration` y no un borde transparente: en alto contraste de Windows ese
 * borde se ve, y los tres destinos parecerían activos.
 */
const clasesPalabra = `font-ar-rotulo text-ar-s font-semibold tracking-ar uppercase decoration-1 underline-offset-9 md:underline-offset-13 ${transicion}`;
const clasesReposo =
  "text-ar-texto group-hover:text-ar-oro-700 group-hover:underline group-hover:decoration-ar-oro";
const clasesActivo = "text-ar-oro-700 underline decoration-ar-oro-700";

/**
 * La barra del sitio: «Ir al contenido», la marca, los destinos y el filete
 * de oro debajo. Va dentro del `<header>` de cada pantalla, que es quien le da el
 * ancho y el fondo, porque el diseño la usa en dos lugares:
 *
 * - adentro del marco, en las pantallas que abren con portada (`Portada`);
 * - suelta arriba de la página, en las demás.
 *
 * Por eso no está en `layout.tsx`, y cada pantalla dice en qué sección está. El
 * destino de «Ir al contenido» es el `id="contenido"` que pone la pantalla, o
 * `Portada`.
 *
 * En celular son dos renglones, con los tres destinos siempre a la vista y la
 * nota debajo de su palabra. Desde `md` es uno solo.
 *
 * No lee la sesión: el MVP no tiene cuentas (ADR 0031), y hacerlo acá volvería
 * dinámicas todas las rutas (ADR 0020).
 */
export function Barra({ seccion, interior = false }: UbicacionEnLaBarra) {
  return (
    <div className="relative flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-ar-filete-oro pt-2 pb-4 md:pb-6">
      {/*
       * Oculto hasta que recibe foco, y ahí ocupa el lugar de la marca, que se
       * vuelve transparente (`peer`). Con este texto y este relleno termina antes
       * de «Catálogo». El relleno y el alto van con `focus:` porque
       * `not-sr-only` los pone en cero.
       */}
      <a
        href="#contenido"
        className="peer sr-only rounded-ar bg-ar-marino font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-sobre-color uppercase focus:not-sr-only focus:absolute focus:top-2 focus:left-0 focus:z-10 focus:flex focus:h-11 focus:items-center focus:px-3 focus:whitespace-nowrap anillo-foco"
      >
        Ir al contenido
      </a>

      <Link
        href="/"
        className={`flex min-h-11 touch-manipulation items-center gap-3 rounded-ar font-ar-titulo text-ar-2xl leading-ar-display text-ar-texto hover:text-ar-oro-700 peer-focus:opacity-0 anillo-foco ${transicion}`}
      >
        <span aria-hidden="true" className="ar-escarapela" />
        <span translate="no">Argentum</span>
        <span className="sr-only">, portada</span>
      </Link>

      <nav aria-label="Principal" className="w-full md:w-auto">
        {/*
         * 290px es lo que ocupan los tres con 32 entre sí. Con menos lugar se
         * acercan parejo, hasta 11px a 320px de pantalla adentro de una portada.
         */}
        <ul className="flex max-w-[290px] flex-wrap justify-between gap-x-2 md:max-w-none md:justify-start md:gap-x-8">
          {DESTINOS.map((destino) => {
            const activo = destino.seccion === seccion;

            return (
              <li key={destino.seccion}>
                {/*
                 * `aria-current` es `"page"` en la pantalla del destino y `"true"`
                 * en las que cuelgan de ella: en una ficha, «Catálogo» es la
                 * sección, no la página actual.
                 */}
                <Link
                  href={`/${destino.seccion}`}
                  aria-current={activo ? (interior ? "true" : "page") : undefined}
                  className="group flex min-h-11 min-w-11 touch-manipulation flex-col rounded-ar py-2 anillo-foco md:flex-row md:items-baseline md:gap-2 md:py-3.25"
                >
                  <span className={`${clasesPalabra} ${activo ? clasesActivo : clasesReposo}`}>{destino.etiqueta}</span>
                  {destino.vistaPrevia && (
                    <>
                      {/* La pausa del lector de pantalla: «Tarjetas, vista previa». */}
                      <span className="sr-only">, </span>
                      <span className="mt-2 font-ar-texto text-ar-s leading-ar-display text-ar-texto-suave italic md:mt-0">
                        vista previa
                      </span>
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
