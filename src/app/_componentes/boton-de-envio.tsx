"use client";

import { useFormStatus } from "react-dom";

import { Icono } from "../iconos.tsx";
import { BOTON_PRIMARIO } from "./botones.ts";

/**
 * El botón que envía un formulario, apagado mientras espera la respuesta.
 *
 * Es un componente aparte porque `useFormStatus` lee el `<form>` que lo contiene:
 * llamado en el mismo componente que lo dibuja, nunca se entera del envío.
 */
export function BotonDeEnvio({ texto, enviando }: Readonly<{ texto: string; enviando: string }>) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`${BOTON_PRIMARIO} disabled:pointer-events-none disabled:opacity-45`}
    >
      {pending ? (
        enviando
      ) : (
        <>
          {texto}
          <Icono nombre="arrow-right" className="size-4.5" />
        </>
      )}
    </button>
  );
}
