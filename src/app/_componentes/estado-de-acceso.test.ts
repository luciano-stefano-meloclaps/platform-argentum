import { describe, expect, it } from "vitest";

import { conLoEscrito } from "./estado-de-acceso.ts";

function formulario(campos: Record<string, string>) {
  const formData = new FormData();
  for (const [nombre, valor] of Object.entries(campos)) formData.set(nombre, valor);
  return formData;
}

describe("conLoEscrito", () => {
  it("devuelve el nombre y el email tal como se escribieron, junto al error de campo", () => {
    const estado = conLoEscrito(
      { ok: false, mensaje: "El email no tiene un formato válido.", campo: "email" },
      formulario({ nombre: " Juana ", email: "a@b", contrasena: "Secreta123" }),
    );

    expect(estado).toEqual({
      ok: false,
      mensaje: "El email no tiene un formato válido.",
      campo: "email",
      escrito: { nombre: " Juana ", email: "a@b" },
    });
  });

  it("conserva el email con un error sin campo, aunque el formulario no tenga nombre", () => {
    const estado = conLoEscrito(
      { ok: false, mensaje: "El email o la contraseña son incorrectos." },
      formulario({ email: "juana@ejemplo.com", contrasena: "Secreta123" }),
    );

    expect(estado.escrito).toEqual({ nombre: "", email: "juana@ejemplo.com" });
  });

  it("nunca devuelve la contraseña", () => {
    const estado = conLoEscrito(
      { ok: false, mensaje: "La contraseña es demasiado larga.", campo: "contrasena" },
      formulario({ nombre: "Juana", email: "juana@ejemplo.com", contrasena: "Secreta123" }),
    );

    expect(JSON.stringify(estado)).not.toContain("Secreta123");
  });
});
