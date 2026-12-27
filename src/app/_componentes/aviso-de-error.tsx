import type { Ref } from "react";

import { Icono } from "../iconos.tsx";

/** Un error que no es de un campo en particular. Recibe el foco cuando aparece. */
export function AvisoDeError({ ref, mensaje }: Readonly<{ ref: Ref<HTMLParagraphElement>; mensaje: string }>) {
  return (
    <p
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="flex items-center gap-3 rounded-ar border border-ar-punzo bg-ar-punzo-100 p-4 text-ar-texto anillo-foco"
    >
      <Icono nombre="warning-circle" className="size-5.5 text-ar-punzo" />
      {mensaje}
    </p>
  );
}
