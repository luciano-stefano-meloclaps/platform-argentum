import { describe, expect, it } from "vitest";

import {
  esDobleToque,
  estadoInicialDelMazo,
  estaTerminado,
  reducirMazo,
  type AccionDelMazo,
  type EstadoDelMazo,
} from "./mazo.ts";

function aplicar(estado: EstadoDelMazo, ...acciones: AccionDelMazo[]): EstadoDelMazo {
  return acciones.reduce(reducirMazo, estado);
}

const acertar: AccionDelMazo = { tipo: "responder", elegido: true, esVerdadera: true };
const errar: AccionDelMazo = { tipo: "responder", elegido: false, esVerdadera: true };
const siguiente: AccionDelMazo = { tipo: "siguiente" };

describe("reducirMazo", () => {
  it("arranca en la primera tarjeta, sin respuesta y con el recuento en cero", () => {
    const estado = estadoInicialDelMazo(3);

    expect(estado).toEqual({ total: 3, indice: 0, aciertos: 0, paraRepasar: 0, resultado: undefined });
    expect(estaTerminado(estado)).toBe(false);
  });

  it.each([
    { elegido: true, esVerdadera: true, resultado: "acierto", aciertos: 1, paraRepasar: 0 },
    { elegido: false, esVerdadera: false, resultado: "acierto", aciertos: 1, paraRepasar: 0 },
    { elegido: true, esVerdadera: false, resultado: "error", aciertos: 0, paraRepasar: 1 },
    { elegido: false, esVerdadera: true, resultado: "error", aciertos: 0, paraRepasar: 1 },
  ])("elegir $elegido cuando es $esVerdadera da $resultado", ({ elegido, esVerdadera, ...esperado }) => {
    const estado = aplicar(estadoInicialDelMazo(3), { tipo: "responder", elegido, esVerdadera });

    // No avanza sola: primero se lee el dorso.
    expect(estado).toMatchObject({ ...esperado, indice: 0 });
  });

  it("responder dos veces la misma tarjeta no cuenta dos veces", () => {
    expect(aplicar(estadoInicialDelMazo(3), acertar, errar)).toMatchObject({ aciertos: 1, paraRepasar: 0 });
  });

  it("siguiente avanza, limpia el resultado y conserva el recuento", () => {
    expect(aplicar(estadoInicialDelMazo(3), acertar, siguiente)).toMatchObject({
      indice: 1,
      resultado: undefined,
      aciertos: 1,
    });
  });

  it("siguiente sin haber respondido no hace nada", () => {
    const inicial = estadoInicialDelMazo(3);

    expect(aplicar(inicial, siguiente)).toBe(inicial);
  });

  it("después de la última queda terminado, y el recuento suma todas las tarjetas", () => {
    const fin = aplicar(estadoInicialDelMazo(3), acertar, siguiente, errar, siguiente, acertar, siguiente);

    expect(estaTerminado(fin)).toBe(true);
    expect(fin).toMatchObject({ aciertos: 2, paraRepasar: 1 });
    expect(aplicar(fin, acertar, siguiente)).toBe(fin);
  });

  it("reiniciar vuelve a cero, a mitad del mazo o al final", () => {
    const aMitad = aplicar(estadoInicialDelMazo(2), errar);
    const fin = aplicar(aMitad, siguiente, acertar, siguiente);

    expect(aplicar(aMitad, { tipo: "reiniciar" })).toEqual(estadoInicialDelMazo(2));
    expect(aplicar(fin, { tipo: "reiniciar" })).toEqual(estadoInicialDelMazo(2));
  });
});

describe("esDobleToque", () => {
  it("el primer toque siempre cuenta", () => {
    expect(esDobleToque(undefined, { detail: 1, timeStamp: 10 })).toBe(false);
  });

  it("descarta el que llega enseguida, aunque el dispositivo no lo informe como doble", () => {
    expect(esDobleToque(1000, { detail: 2, timeStamp: 1250 })).toBe(true);
    expect(esDobleToque(1000, { detail: 1, timeStamp: 1250 })).toBe(true);
  });

  it("no descarta a quien toca rápido pero de a uno", () => {
    expect(esDobleToque(1000, { detail: 2, timeStamp: 1450 })).toBe(false);
  });

  it("el teclado nunca es un doble toque", () => {
    expect(esDobleToque(1000, { detail: 0, timeStamp: 1050 })).toBe(false);
  });
});
