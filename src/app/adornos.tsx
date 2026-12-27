/**
 * Los filetes del sistema de diseño que llevan algo en el centro. Los demás
 * adornos son clases de `globals.css`, en «Adornos».
 *
 * La geometría es la de `argentum-tema.css`. Son ornamento: van con
 * `aria-hidden` y nunca son lo único que informa.
 */

/* La doble línea que llega hasta el centro, desde cada lado. */
const linea = "h-1.25 min-w-0 flex-1 border-y border-current";

/** Separa secciones. Uno por corte, nunca dos seguidos. */
export function FileteConRombo() {
  return (
    <div aria-hidden="true" className="flex items-center text-ar-celeste">
      <span className={linea} />
      <span className="relative mx-7.5 flex size-3.25 shrink-0 rotate-45 items-center justify-center border border-current">
        <span className="absolute top-4 -left-2.5 size-1.25 bg-current" />
        <span className="absolute -top-2.5 left-4 size-1.25 bg-current" />
        <span className="size-0.75 bg-current" />
      </span>
      <span className={linea} />
    </div>
  );
}

/** Abre un bloque importante. Uno por pantalla. */
export function FileteConSol() {
  return (
    <div aria-hidden="true" className="flex items-end text-ar-celeste">
      <span className={linea} />
      <span className="ar-sol-chico" />
      <span className={linea} />
    </div>
  );
}

/** Celeste, blanco, celeste, con la escarapela. Solo en el pie. */
export function Cinta() {
  return (
    <div aria-hidden="true" className="flex items-center text-ar-celeste">
      <span className="h-2.25 min-w-0 flex-1 border-y-3 border-current" />
      <span className="ar-escarapela mx-4" />
      <span className="h-2.25 min-w-0 flex-1 border-y-3 border-current" />
    </div>
  );
}
