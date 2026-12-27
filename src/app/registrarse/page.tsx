import type { Metadata } from "next";

import { Acceso } from "../_componentes/acceso.tsx";
import { registrarseConFormulario } from "./acciones.ts";
import { FormularioDeRegistro } from "./formulario-de-registro.tsx";

/**
 * «Crear cuenta» (tickets #113 y #275, ADR 0019): alta con email y contraseña, o
 * con Google. La composición es la de `Acceso`, que comparte con `/ingresar`.
 */
export const metadata: Metadata = {
  title: "Creá tu cuenta | Argentum",
};

export default function PaginaDeRegistro() {
  return (
    <Acceso
      ruta="/registrarse"
      panel={{
        rotulo: "Sumate",
        titulo: "Un país para estudiar de a capítulos",
        bajada: "Podés leerlo sin cuenta. Si querés la tuya, la creás acá.",
        ventajas: [
          {
            icono: "key",
            titulo: "Entrás como prefieras",
            detalle: "Con tu email y una contraseña, o con Google.",
          },
          {
            icono: "book-open",
            titulo: "Leer no pide cuenta",
            detalle: "Las fichas están abiertas: podés recorrer el catálogo sin registrarte.",
          },
        ],
      }}
      titulo="Crear cuenta"
      bajada="Tres datos y listo."
      pie={{ pregunta: "¿Ya tenés cuenta?", enlace: "Ingresá", ruta: "/ingresar" }}
    >
      <FormularioDeRegistro accion={registrarseConFormulario} />
    </Acceso>
  );
}
