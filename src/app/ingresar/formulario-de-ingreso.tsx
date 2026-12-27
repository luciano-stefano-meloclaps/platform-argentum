"use client";

import { useActionState, useEffect, useRef } from "react";

import { AvisoDeError } from "../_componentes/aviso-de-error.tsx";
import { BotonDeEnvio } from "../_componentes/boton-de-envio.tsx";
import { Campo } from "../_componentes/campo.tsx";
import { ESTADO_INICIAL, type EstadoDeAcceso } from "../_componentes/estado-de-acceso.ts";

type Props = Readonly<{
  accion: (estadoPrevio: EstadoDeAcceso, formData: FormData) => Promise<EstadoDeAcceso>;
}>;

/**
 * El formulario de ingreso (ticket #114). La mutación corre en el servidor:
 * `accion` es la Server Action de `./acciones.ts`.
 *
 * **Validación:** la de verdad vive en `identidad.iniciarSesion` y llega ya
 * traducida. `required` y `type="email"` dan una primera señal del navegador.
 *
 * **Errores:** una credencial incorrecta no señala un campo, porque Better Auth no
 * dice cuál falló, para no confirmar si un email existe. Va como aviso general,
 * igual que cualquier otro error sin campo.
 */
export function FormularioDeIngreso({ accion }: Props) {
  const [estado, enviarFormulario] = useActionState(accion, ESTADO_INICIAL);

  const errorGeneral = !estado.ok && estado.campo === undefined ? estado.mensaje : undefined;
  const errorDe = (campo: "email" | "contrasena") => (!estado.ok && estado.campo === campo ? estado.mensaje : undefined);

  const refEmail = useRef<HTMLInputElement>(null);
  const refContrasena = useRef<HTMLInputElement>(null);
  const refErrorGeneral = useRef<HTMLParagraphElement>(null);

  /** Al volver del servidor con un error, el foco va a lo que falló. */
  useEffect(() => {
    if (estado.ok) return;

    if (estado.campo === "email") refEmail.current?.focus();
    else if (estado.campo === "contrasena") refContrasena.current?.focus();
    else refErrorGeneral.current?.focus();
  }, [estado]);

  return (
    <form action={enviarFormulario} className="flex flex-col gap-6">
      {errorGeneral !== undefined && <AvisoDeError ref={refErrorGeneral} mensaje={errorGeneral} />}
      <Campo
        ref={refEmail}
        name="email"
        etiqueta="Email"
        icono="envelope-simple"
        type="email"
        autoComplete="email"
        placeholder="juana@ejemplo.com"
        valorInicial={estado.escrito.email}
        error={errorDe("email")}
      />
      <Campo
        ref={refContrasena}
        name="contrasena"
        etiqueta="Contraseña"
        icono="lock-simple"
        type="password"
        autoComplete="current-password"
        error={errorDe("contrasena")}
      />
      <BotonDeEnvio texto="Ingresar" enviando="Ingresando…" />
    </form>
  );
}
