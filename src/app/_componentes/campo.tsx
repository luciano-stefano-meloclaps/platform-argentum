"use client";

import { useId, useState, type ComponentProps, type Ref } from "react";
import { useFormStatus } from "react-dom";

import { Icono } from "../iconos.tsx";

type Props = Readonly<{
  ref: Ref<HTMLInputElement>;
  /** El nombre con el que viaja en el formulario. */
  name: string;
  etiqueta: string;
  icono: ComponentProps<typeof Icono>["nombre"];
  /** Con `password`, el campo suma el botón de mostrar y ocultar. */
  type: "text" | "email" | "password";
  autoComplete: string;
  placeholder?: string;
  minLength?: number;
  /** Lo que ya se había escrito, cuando el servidor devuelve un error. */
  valorInicial?: string;
  /** Lo que conviene saber antes de escribir. Un error ocupa su lugar. */
  ayuda?: string;
  error: string | undefined;
}>;

/**
 * Un campo obligatorio de formulario: el rótulo, una línea con su ícono y,
 * debajo, la ayuda o el error, asociados con `aria-describedby`.
 *
 * El valor lo guarda el navegador, no React. Por eso mostrar la contraseña no
 * borra lo escrito: solo cambia el `type` del mismo `<input>`.
 *
 * En pantalla táctil el texto va en 18px, por el mismo motivo que en el buscador
 * del catálogo: con menos de 16, iOS agranda la página.
 */
export function Campo({
  ref,
  name,
  etiqueta,
  icono,
  type,
  autoComplete,
  placeholder,
  minLength,
  valorInicial,
  ayuda,
  error,
}: Props) {
  const id = useId();
  const idMensaje = `${id}-mensaje`;
  const [visible, setVisible] = useState(false);
  const { pending } = useFormStatus();

  // Al enviar se vuelve a ocultar: así el navegador no la toma por un texto común.
  if (pending && visible) setVisible(false);

  const esContrasena = type === "password";
  const hayMensaje = error !== undefined || ayuda !== undefined;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="self-start font-ar-rotulo text-ar-s font-semibold tracking-ar text-ar-celeste-700 uppercase"
      >
        {etiqueta}
      </label>
      <div className="relative">
        <Icono
          nombre={icono}
          className="pointer-events-none absolute top-1/2 left-0 size-4.5 -translate-y-1/2 text-ar-texto-suave"
        />
        {/* Edge dibuja su propio ojo (`::-ms-reveal`): se saca, para que no haya dos. */}
        <input
          ref={ref}
          id={id}
          name={name}
          type={esContrasena && visible ? "text" : type}
          autoComplete={autoComplete}
          autoCapitalize={type === "text" ? undefined : "none"}
          spellCheck={false}
          placeholder={placeholder}
          defaultValue={valorInicial}
          required
          minLength={minLength}
          aria-invalid={error !== undefined}
          aria-describedby={hayMensaje ? idMensaje : undefined}
          className={`block min-h-11 w-full appearance-none border-b bg-transparent pl-7.5 font-ar-texto text-ar-m text-ar-texto anillo-foco placeholder:text-ar-m placeholder:text-ar-texto-suave placeholder:italic placeholder:opacity-100 pointer-coarse:text-ar-l [&::-ms-reveal]:hidden ${esContrasena ? "pr-12" : ""} ${error === undefined ? "border-ar-texto-suave" : "border-ar-punzo"}`}
        />
        {esContrasena && (
          // El nombre dice qué va a hacer, y cambia con cada clic: por eso no lleva `aria-pressed`.
          <button
            type="button"
            aria-controls={id}
            aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
            onClick={() => {
              setVisible(!visible);
            }}
            className="absolute top-0 right-0 grid size-11 cursor-pointer touch-manipulation place-items-center rounded-ar text-ar-texto-suave anillo-foco hover:text-ar-celeste-700 motion-safe:transition-colors motion-safe:duration-200"
          >
            <Icono nombre={visible ? "eye-slash" : "eye"} className="size-4.5" />
          </button>
        )}
      </div>
      {error !== undefined ? (
        <p id={idMensaje} role="alert" className="flex items-start gap-2 text-ar-s text-ar-punzo">
          <Icono nombre="warning-circle" className="mt-0.25 size-4" />
          {error}
        </p>
      ) : (
        ayuda !== undefined && (
          <p id={idMensaje} className="text-ar-s text-ar-texto-suave italic">
            {ayuda}
          </p>
        )
      )}
    </div>
  );
}
