/**
 * Las clases de los botones del sistema. Son clases y no un componente porque a
 * veces es un `<button>`, que actúa, y a veces un enlace, que navega.
 */
const BASE =
  "inline-flex cursor-pointer touch-manipulation items-center justify-center rounded-ar py-2 font-ar-rotulo font-semibold tracking-ar uppercase border anillo-foco motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-px";

/* 44, 48 y 56px. En celular el grande se angosta, para que a 320px «Ver el catálogo» entre en un renglón. */
const CHICO = "min-h-11 gap-3 px-4 text-ar-s";
const MEDIANO = "min-h-12 gap-3 px-6 text-ar-m";
const GRANDE = "min-h-14 gap-2 px-4 text-ar-m sm:gap-3 sm:px-6";

const PRIMARIO =
  "border-ar-marino bg-ar-marino text-ar-sobre-color selection:text-ar-sobre-color hover:border-ar-celeste-700 hover:bg-ar-celeste-700";

const SECUNDARIO =
  "border-ar-marino text-ar-marino hover:border-ar-celeste-700 hover:bg-ar-celeste-100 hover:text-ar-celeste-700";

const NEUTRO =
  "border-ar-texto-suave text-ar-texto-suave hover:border-ar-celeste-700 hover:bg-ar-celeste-100 hover:text-ar-celeste-700";

/** Uno por pantalla, sea mediano o grande. */
export const BOTON_PRIMARIO = `${BASE} ${MEDIANO} ${PRIMARIO}`;
export const BOTON_PRIMARIO_GRANDE = `${BASE} ${GRANDE} ${PRIMARIO}`;

/** Opciones parejas, sin una principal, o la que acompaña a un primario mediano. */
export const BOTON_SECUNDARIO = `${BASE} ${MEDIANO} ${SECUNDARIO}`;

/** La acción que acompaña a la primaria. */
export const BOTON_NEUTRO_CHICO = `${BASE} ${CHICO} ${NEUTRO}`;
export const BOTON_NEUTRO_GRANDE = `${BASE} ${GRANDE} ${NEUTRO}`;
