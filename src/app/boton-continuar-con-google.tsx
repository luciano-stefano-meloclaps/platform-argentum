"use client";

import { BOTON_NEUTRO_CHICO } from "./_componentes/botones.ts";
import { authClient } from "./auth-cliente.ts";
import { Icono } from "./iconos.tsx";

async function continuarConGoogle() {
  // `callbackURL` no se fija: el valor por omisión de Better Auth ya es "/"
  // (verificado vía Context7), la misma home a la que llevan el alta y el
  // inicio de sesión con email.
  await authClient.signIn.social({ provider: "google" });
}

/**
 * "Continuar con Google" (ticket #115, ADR 0019 Regla 4): dispara el flujo de
 * Google directo desde el navegador, sin pasar por `identidad.ts` — el
 * intercambio OAuth es una coreografía de saltos del navegador que ninguna
 * función de servidor puede mediar sola, así que esta es la única pieza de la
 * interfaz que le habla al cliente de Better Auth en vez de al módulo.
 *
 * Lo muestra `Acceso`, en `/registrarse` y en `/ingresar`. El logotipo va en un
 * solo color, como en el diseño, y es decorativo: la acción la dice el texto.
 */
export function BotonContinuarConGoogle() {
  return (
    <button
      type="button"
      onClick={() => {
        void continuarConGoogle();
      }}
      className={BOTON_NEUTRO_CHICO}
    >
      <Icono nombre="google-logo" className="size-4.5" />
      Continuar con Google
    </button>
  );
}
