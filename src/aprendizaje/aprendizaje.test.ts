import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Entidad } from "../catalogo/catalogo.ts";
import { obtenerMazo, obtenerQuiz } from "./aprendizaje.ts";

/**
 * El módulo se prueba por su interfaz, con un catálogo de mentira: así no depende
 * de la base ni de qué fichas haya publicadas.
 */
const { listarPorTipo } = vi.hoisted(() => ({ listarPorTipo: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("../catalogo/catalogo.ts", () => ({ listarPorTipo }));

function procer(nombre: string, cambios: Partial<Entidad<"procer">["datos"]> = {}): Entidad<"procer"> {
  const slug = nombre.toLowerCase().replaceAll(" ", "-");

  return {
    id: `id-de-${slug}`,
    tipo: "procer",
    slug,
    nombre,
    rutaDeImagen: `/contenido/procer/${slug}.webp`,
    datos: {
      nombreCompleto: `${nombre} Completo`,
      anioDeNacimiento: 1800,
      anioDeMuerte: 1870,
      resumen: `Resumen número ${nombre.length}.`,
      semblanza: "Una semblanza.",
      imagen: { textoAlternativo: "Un retrato.", credito: "Alguien.", licencia: "dominio-publico" },
      ...cambios,
    },
  };
}

const ADA = procer("Ada Alba", { anioDeNacimiento: 1770, anioDeMuerte: 1820, resumen: "Abrió la escuela." });
const BRUNO = procer("Bruno Bosque", { anioDeNacimiento: 1780, anioDeMuerte: 1850, resumen: "Cruzó la sierra." });
const CIRA = procer("Cira Campo", { anioDeNacimiento: 1790, anioDeMuerte: 1860, resumen: "Fundó el diario." });
const TODAS = [ADA, BRUNO, CIRA];
/** Con ella son cuatro, las que hacen falta para armar las opciones del quiz. */
const DELIA = procer("Delia Duarte", { anioDeNacimiento: 1801, anioDeMuerte: 1871, resumen: "Trazó el puerto." });
const CUATRO = [...TODAS, DELIA];

/** El mazo de ese catálogo, con sus tarjetas por identificador. */
async function mazoDe(...entidades: Entidad<"procer">[]) {
  listarPorTipo.mockResolvedValue(entidades);
  const tarjetas = await obtenerMazo();
  return { tarjetas, porId: new Map(tarjetas.map((tarjeta) => [tarjeta.id, tarjeta])) };
}

/** El quiz de ese catálogo, con sus preguntas por identificador. */
async function quizDe(...entidades: Entidad<"procer">[]) {
  listarPorTipo.mockResolvedValue(entidades);
  const quiz = await obtenerQuiz();
  return { ...quiz, porId: new Map(quiz.preguntas.map((pregunta) => [pregunta.id, pregunta])) };
}

/** Un catálogo de `cantidad` fichas, todas con datos distintos. */
function catalogoDe(cantidad: number) {
  return Array.from({ length: cantidad }, (_, i) =>
    procer(`Persona P${"abcdefghijklmnopqrstuvwxyz".charAt(i)}`, {
      anioDeNacimiento: 1700 + i,
      anioDeMuerte: 1800 + i,
      resumen: `Hizo la obra ${i}.`,
    }),
  );
}

beforeEach(() => {
  listarPorTipo.mockReset();
});

describe("obtenerMazo", () => {
  it("un catálogo vacío da un mazo vacío", async () => {
    expect((await mazoDe()).tarjetas).toEqual([]);
  });

  it("da tres tarjetas por ficha, con identificadores que no se repiten", async () => {
    const { tarjetas, porId } = await mazoDe(...TODAS);

    expect(listarPorTipo).toHaveBeenCalledWith("procer");
    expect(tarjetas).toHaveLength(9);
    expect(porId.size).toBe(9);
    expect([...porId.keys()]).toEqual(
      expect.arrayContaining(["ada-alba:anioDeNacimiento", "ada-alba:anioDeMuerte", "ada-alba:resumen"]),
    );
  });

  it("una ficha sola solo puede dar tarjetas verdaderas", async () => {
    const { porId } = await mazoDe(ADA);
    const ficha = { tipo: "procer", slug: "ada-alba", nombre: "Ada Alba" };

    expect(Object.fromEntries(porId)).toEqual({
      "ada-alba:anioDeNacimiento": {
        id: "ada-alba:anioDeNacimiento",
        afirmacion: "Ada Alba nació en 1770.",
        esVerdadera: true,
        datoCorrecto: "Nació en 1770.",
        ficha,
      },
      "ada-alba:anioDeMuerte": {
        id: "ada-alba:anioDeMuerte",
        afirmacion: "Ada Alba murió en 1820.",
        esVerdadera: true,
        datoCorrecto: "Murió en 1820.",
        ficha,
      },
      "ada-alba:resumen": {
        id: "ada-alba:resumen",
        afirmacion: "Estas líneas hablan de Ada Alba: «Abrió la escuela.»",
        esVerdadera: true,
        datoCorrecto: "Hablan de Ada Alba.",
        ficha,
      },
    });
  });

  it("la falsa usa el dato de otra ficha, y el dorso conserva el de la propia", async () => {
    const { porId } = await mazoDe(...TODAS);

    expect(porId.get("ada-alba:anioDeMuerte")).toMatchObject({
      afirmacion: "Ada Alba murió en 1850.",
      esVerdadera: false,
      datoCorrecto: "Murió en 1820.",
      ficha: { slug: "ada-alba" },
    });
    expect(porId.get("bruno-bosque:resumen")).toMatchObject({
      afirmacion: "Estas líneas hablan de Cira Campo: «Cruzó la sierra.»",
      esVerdadera: false,
      datoCorrecto: "Hablan de Bruno Bosque.",
      ficha: { slug: "bruno-bosque" },
    });
  });

  it("reparte verdaderas y falsas por mitades", async () => {
    const { tarjetas } = await mazoDe(...TODAS, DELIA);

    expect(tarjetas.filter(({ esVerdadera }) => esVerdadera)).toHaveLength(6);
    expect(tarjetas.filter(({ esVerdadera }) => !esVerdadera)).toHaveLength(6);
  });

  it("sin año de muerte no hay tarjeta de muerte, ni la ficha presta ese dato", async () => {
    const bruno = procer("Bruno Bosque");
    delete bruno.datos.anioDeMuerte;
    const { tarjetas, porId } = await mazoDe(ADA, bruno, CIRA);

    expect(tarjetas).toHaveLength(8);
    expect(porId.has("bruno-bosque:anioDeMuerte")).toBe(false);
    expect(porId.get("ada-alba:anioDeMuerte")?.afirmacion).toBe("Ada Alba murió en 1860.");
    expect(tarjetas.some(({ afirmacion }) => afirmacion.includes("undefined"))).toBe(false);
  });
});

describe("una afirmación falsa es falsa de verdad", () => {
  it("saltea a la entidad que comparte el año", async () => {
    const { porId } = await mazoDe(ADA, procer("Bruno Bosque", { anioDeMuerte: 1820 }), CIRA);

    expect(porId.get("ada-alba:anioDeMuerte")).toMatchObject({
      afirmacion: "Ada Alba murió en 1860.",
      esVerdadera: false,
    });
  });

  it("si todas comparten el año, la tarjeta sale verdadera", async () => {
    const { porId } = await mazoDe(ADA, procer("Bruno Bosque", { anioDeMuerte: 1820 }));

    expect(porId.get("ada-alba:anioDeMuerte")).toMatchObject({
      afirmacion: "Ada Alba murió en 1820.",
      esVerdadera: true,
    });
  });

  it("no atribuye un resumen a alguien que ese resumen nombra", async () => {
    const bruno = procer("Bruno Bosque", { resumen: "Peleó junto a Campo en la sierra." });
    const { porId } = await mazoDe(ADA, bruno, CIRA);

    expect(porId.get("bruno-bosque:resumen")).toMatchObject({
      afirmacion: "Estas líneas hablan de Ada Alba: «Peleó junto a Campo en la sierra.»",
      esVerdadera: false,
    });
  });

  it("no atribuye un resumen a quien tiene uno igual", async () => {
    const { porId } = await mazoDe(ADA, BRUNO, procer("Cira Campo", { resumen: BRUNO.datos.resumen }));

    expect(porId.get("bruno-bosque:resumen")?.afirmacion).toContain("hablan de Ada Alba:");
  });
});

describe("el resumen que nombra a su propia entidad", () => {
  it.each(["Ada Alba abrió la escuela.", "La escuela de Alba.", "Alba, maestra."])(
    "no da tarjeta: «%s»",
    async (resumen) => {
      const { porId } = await mazoDe(procer("Ada Alba", { resumen }), BRUNO);

      expect(porId.has("ada-alba:resumen")).toBe(false);
      expect(porId.has("ada-alba:anioDeNacimiento")).toBe(true);
    },
  );

  it("pero su nombre sirve para la tarjeta falsa de otra ficha", async () => {
    const { porId } = await mazoDe(procer("Ada Alba", { resumen: "Alba, maestra." }), BRUNO);

    expect(porId.get("bruno-bosque:resumen")).toMatchObject({
      afirmacion: "Estas líneas hablan de Ada Alba: «Cruzó la sierra.»",
      esVerdadera: false,
    });
  });

  it("una palabra que solo contiene el apellido no cuenta como nombrarla", async () => {
    const { porId } = await mazoDe(procer("Ada Alba", { resumen: "Nació en Albarracín." }));

    expect(porId.has("ada-alba:resumen")).toBe(true);
  });

  it("un apellido con tilde se compara entero, no por los pedazos que deja la tilde", async () => {
    const { porId } = await mazoDe(
      procer("Ada Falcón", { resumen: "La razón de Falcón." }),
      procer("Bruno Falcón", { resumen: "Defendió la razón." }),
    );

    expect(porId.has("ada-falcón:resumen")).toBe(false);
    expect(porId.has("bruno-falcón:resumen")).toBe(true);
  });
});

describe("la generación es determinista", () => {
  it("el mismo catálogo da el mismo mazo, venga en el orden que venga", async () => {
    const { tarjetas } = await mazoDe(...TODAS);

    expect((await mazoDe(...TODAS)).tarjetas).toEqual(tarjetas);
    expect((await mazoDe(CIRA, ADA, BRUNO)).tarjetas).toEqual(tarjetas);
  });

  it("el orden mezcla las fichas y no alterna verdadero y falso", async () => {
    const { tarjetas } = await mazoDe(...TODAS);
    const alternada = tarjetas.every(({ esVerdadera }, i) => i === 0 || esVerdadera !== tarjetas[i - 1]?.esVerdadera);
    const agrupadas = tarjetas.every(({ ficha }, i) => ficha.slug === tarjetas[i - (i % 3)]?.ficha.slug);

    expect(alternada).toBe(false);
    expect(agrupadas).toBe(false);
  });
});

describe("obtenerQuiz", () => {
  it.each([0, 1, 3])("con %i fichas no alcanzan las opciones, y no hay preguntas", async (cantidad) => {
    expect((await quizDe(...CUATRO.slice(0, cantidad))).preguntas).toEqual([]);
  });

  it("con cuatro fichas da tres preguntas por cada una, y una partida es de diez", async () => {
    const { preguntas, porId, preguntasPorPartida } = await quizDe(...CUATRO);

    expect(listarPorTipo).toHaveBeenCalledWith("procer");
    expect(preguntas).toHaveLength(12);
    expect(porId.size).toBe(12);
    expect(preguntasPorPartida).toBe(10);
  });

  it("cada pregunta lleva el enunciado, la correcta, el dato y su ficha", async () => {
    const { porId } = await quizDe(...CUATRO);
    const ficha = { tipo: "procer", slug: "ada-alba", nombre: "Ada Alba" };

    expect(porId.get("ada-alba:anioDeNacimiento")).toMatchObject({
      enunciado: "¿En qué año nació Ada Alba?",
      correcta: "1770",
      datoCorrecto: "Nació en 1770.",
      ficha,
    });
    expect(porId.get("ada-alba:anioDeMuerte")).toMatchObject({
      enunciado: "¿En qué año murió Ada Alba?",
      correcta: "1820",
      datoCorrecto: "Murió en 1820.",
      ficha,
    });
    expect(porId.get("ada-alba:resumen")).toMatchObject({
      enunciado: "¿De quién hablan estas líneas? «Abrió la escuela.»",
      correcta: "Ada Alba",
      datoCorrecto: "Hablan de Ada Alba.",
      ficha,
    });
  });

  it("las opciones son la correcta y el mismo dato de otras tres fichas", async () => {
    const { porId } = await quizDe(...CUATRO);

    expect(porId.get("ada-alba:anioDeMuerte")?.opciones.toSorted()).toEqual(["1820", "1850", "1860", "1871"]);
    expect(porId.get("ada-alba:resumen")?.opciones.toSorted()).toEqual([
      "Ada Alba",
      "Bruno Bosque",
      "Cira Campo",
      "Delia Duarte",
    ]);
  });

  it("son siempre cuatro opciones distintas, con la correcta entre ellas", async () => {
    const { preguntas } = await quizDe(...catalogoDe(20));

    expect(preguntas).toHaveLength(60);
    for (const { opciones, correcta } of preguntas) {
      expect(new Set(opciones).size).toBe(4);
      expect(opciones).toHaveLength(4);
      expect(opciones).toContain(correcta);
    }
  });
});

describe("la pregunta que no se puede armar bien no se genera", () => {
  it("un año repetido cuenta como una sola opción", async () => {
    const { porId } = await quizDe(ADA, BRUNO, CIRA, procer("Delia Duarte", { anioDeNacimiento: 1790 }));

    expect([...porId.keys()].filter((id) => id.endsWith(":anioDeNacimiento"))).toEqual([]);
    expect(porId.has("ada-alba:anioDeMuerte")).toBe(true);
  });

  it("sin año de muerte, ni la ficha da esa pregunta ni presta ese dato", async () => {
    const delia = procer("Delia Duarte", { anioDeNacimiento: 1801 });
    delete delia.datos.anioDeMuerte;
    const { porId } = await quizDe(...TODAS, delia);

    expect([...porId.keys()].filter((id) => id.endsWith(":anioDeMuerte"))).toEqual([]);
    expect(porId.has("delia-duarte:anioDeNacimiento")).toBe(true);
  });

  it("nadie a quien el resumen nombra es distractor: con cuatro fichas, esa pregunta falta", async () => {
    const bruno = procer("Bruno Bosque", { ...BRUNO.datos, resumen: "Peleó junto a Campo en la sierra." });
    const { preguntas, porId } = await quizDe(ADA, bruno, CIRA, DELIA);

    expect(porId.has("bruno-bosque:resumen")).toBe(false);
    expect(preguntas).toHaveLength(11);

    const conUnaMas = await quizDe(ADA, bruno, CIRA, DELIA, procer("Elio Estévez"));
    expect(conUnaMas.porId.get("bruno-bosque:resumen")?.opciones.toSorted()).toEqual([
      "Ada Alba",
      "Bruno Bosque",
      "Delia Duarte",
      "Elio Estévez",
    ]);
  });

  it("quien tiene el mismo resumen no es distractor", async () => {
    const cira = procer("Cira Campo", { ...CIRA.datos, resumen: BRUNO.datos.resumen });
    const { porId } = await quizDe(ADA, BRUNO, cira, DELIA);

    expect(porId.has("bruno-bosque:resumen")).toBe(false);
    expect(porId.has("ada-alba:resumen")).toBe(true);
  });

  it("un resumen que nombra a su entidad no da pregunta, pero ella sirve de distractor", async () => {
    const ada = procer("Ada Alba", { ...ADA.datos, resumen: "Alba abrió la escuela." });
    const { porId } = await quizDe(ada, BRUNO, CIRA, DELIA);

    expect(porId.has("ada-alba:resumen")).toBe(false);
    expect(porId.get("bruno-bosque:resumen")?.opciones).toContain("Ada Alba");
  });
});

describe("el quiz es determinista y no es predecible", () => {
  it("el mismo catálogo da el mismo quiz, venga en el orden que venga", async () => {
    const { preguntas } = await quizDe(...CUATRO);

    expect((await quizDe(...CUATRO)).preguntas).toEqual(preguntas);
    expect((await quizDe(...CUATRO.toReversed())).preguntas).toEqual(preguntas);
  });

  it("no recorta: trae las preguntas de todas las fichas y de todos los campos", async () => {
    const { preguntas } = await quizDe(...catalogoDe(20));

    expect(new Set(preguntas.map(({ ficha }) => ficha.slug)).size).toBe(20);
    expect(new Set(preguntas.map(({ id }) => id.split(":")[1])).size).toBe(3);
  });

  it("la correcta cae en las cuatro posiciones, sin una que se lleve la mayoría", async () => {
    const { preguntas } = await quizDe(...catalogoDe(20));
    const veces = [0, 1, 2, 3].map(
      (posicion) => preguntas.filter(({ opciones, correcta }) => opciones[posicion] === correcta).length,
    );

    // De 60, lo parejo son 15 en cada una.
    expect(Math.min(...veces)).toBeGreaterThanOrEqual(8);
    expect(Math.max(...veces)).toBeLessThanOrEqual(24);
  });

  it("los distractores no son siempre los mismos", async () => {
    const { preguntas } = await quizDe(...catalogoDe(20));
    const usados = new Set(
      preguntas
        .filter(({ id }) => id.endsWith(":anioDeNacimiento"))
        .flatMap(({ opciones, correcta }) => opciones.filter((opcion) => opcion !== correcta)),
    );

    expect(usados.size).toBeGreaterThan(10);
  });
});
