import { describe, expect, it } from "vitest";

import { esDobleToque } from "./doble-toque.ts";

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
