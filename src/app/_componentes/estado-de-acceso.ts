import type { Resultado } from "../../identidad/identidad.ts";

/**
 * Lo que un formulario de acceso recibe de vuelta: el resultado del módulo y lo
 * que la persona había escrito, para no hacérselo escribir otra vez.
 */
export type EstadoDeAcceso = Resultado & Readonly<{ escrito: Readonly<{ nombre: string; email: string }> }>;

export const ESTADO_INICIAL: EstadoDeAcceso = { ok: true, escrito: { nombre: "", email: "" } };

/**
 * Suma al resultado lo escrito. Hace falta porque React vacía el formulario
 * cuando termina la acción, y lo deja en los `defaultValue` que tenga.
 *
 * La contraseña queda afuera a propósito: no vuelve del servidor.
 */
export function conLoEscrito(resultado: Resultado, formData: FormData): EstadoDeAcceso {
  return {
    ...resultado,
    escrito: { nombre: String(formData.get("nombre") ?? ""), email: String(formData.get("email") ?? "") },
  };
}
