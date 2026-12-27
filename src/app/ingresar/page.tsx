import type { Metadata } from "next";

import { Acceso } from "../_componentes/acceso.tsx";
import { iniciarSesionConFormulario } from "./acciones.ts";
import { FormularioDeIngreso } from "./formulario-de-ingreso.tsx";

/**
 * «Ingresar» (tickets #114 y #275, ADR 0019): inicio de sesión con email y
 * contraseña, o con Google. La composición es la de `Acceso`, que comparte con
 * `/registrarse`.
 */
export const metadata: Metadata = {
  title: "Ingresá | Argentum",
};

export default function PaginaDeIngreso() {
  return (
    <Acceso
      ruta="/ingresar"
      panel={{
        rotulo: "Bienvenida de vuelta",
        titulo: "El catálogo te espera",
        bajada: "Entrá como te registraste: con tu email o con Google.",
        ventajas: [
          {
            icono: "book-open",
            titulo: "Leer no pide cuenta",
            detalle: "Las fichas están abiertas: podés recorrer el catálogo sin ingresar.",
          },
        ],
      }}
      titulo="Ingresar"
      bajada="Con tu email y tu contraseña."
      pie={{ pregunta: "¿Todavía no tenés cuenta?", enlace: "Creá una", ruta: "/registrarse" }}
    >
      <FormularioDeIngreso accion={iniciarSesionConFormulario} />
    </Acceso>
  );
}
