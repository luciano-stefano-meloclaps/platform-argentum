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
 * El formulario de alta (ticket #113). La mutación corre en el servidor: `accion`
 * es la Server Action de `./acciones.ts`.
 *
 * **Validación:** la de verdad —formato de email, largo de la contraseña, email ya
 * registrado— vive en `identidad.registrarse` y llega ya traducida (ADR 0019,
 * Regla 4). `required`, `type="email"` y `minLength` dan una primera señal del
 * navegador.
 */
export function FormularioDeRegistro({ accion }: Props) {
  const [estado, enviarFormulario] = useActionState(accion, ESTADO_INICIAL);

  const errorGeneral = !estado.ok && estado.campo === undefined ? estado.mensaje : undefined;
  const errorDe = (campo: "nombre" | "email" | "contrasena") =>
    !estado.ok && estado.campo === campo ? estado.mensaje : undefined;

  const refNombre = useRef<HTMLInputElement>(null);
  const refEmail = useRef<HTMLInputElement>(null);
  const refContrasena = useRef<HTMLInputElement>(null);
  const refErrorGeneral = useRef<HTMLParagraphElement>(null);

  /** Al volver del servidor con un error, el foco va a lo que falló. */
  useEffect(() => {
    if (estado.ok) return;

    if (estado.campo === "nombre") refNombre.current?.focus();
    else if (estado.campo === "email") refEmail.current?.focus();
    else if (estado.campo === "contrasena") refContrasena.current?.focus();
    else refErrorGeneral.current?.focus();
  }, [estado]);

  return (
    <form action={enviarFormulario} className="flex flex-col gap-6">
      {errorGeneral !== undefined && <AvisoDeError ref={refErrorGeneral} mensaje={errorGeneral} />}
      <Campo
        ref={refNombre}
        name="nombre"
        etiqueta="Nombre"
        icono="user"
        type="text"
        autoComplete="name"
        placeholder="Juana Azurduy"
        valorInicial={estado.escrito.nombre}
        error={errorDe("nombre")}
      />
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
        autoComplete="new-password"
        minLength={8}
        ayuda="Al menos 8 caracteres."
        error={errorDe("contrasena")}
      />
      <BotonDeEnvio texto="Crear cuenta" enviando="Creando la cuenta…" />
    </form>
  );
}
