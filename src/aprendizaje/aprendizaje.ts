import "server-only";

import { createHash } from "node:crypto";

import { listarPorTipo, type Entidad } from "../catalogo/catalogo.ts";

/**
 * El módulo `aprendizaje` (ADR 0002): arma el repaso a partir del catálogo.
 *
 * **Interfaz:**
 *
 * - `obtenerMazo()`: el único **mazo** del MVP, con las **tarjetas** de todas las
 *   fichas publicadas (ADR 0031).
 * - `obtenerQuiz()`: todas las preguntas que da el catálogo, y cuántas entran en
 *   una **partida**.
 *
 * «Publicadas» son todas las que devuelve `catalogo`, igual que en `/catalogo`:
 * también la de Belgrano, aunque su imagen sea provisoria (#245).
 *
 * **Invariantes:**
 *
 * - Todo sale de los campos de las fichas, que se le piden a `catalogo`. Este
 *   módulo no consulta la base ni redacta explicaciones.
 * - La generación es determinista: el mismo catálogo da el mismo mazo y el mismo
 *   quiz, en el mismo orden, que ya viene mezclado. No hay azar acá: si una
 *   pantalla quiere sortear, lo hace en el navegador (ADR 0016, Regla 5).
 * - Por eso el quiz viene entero y **la partida la sortea la pantalla**: toma
 *   hasta `preguntasPorPartida`, sin repetir. Si el módulo cortara, la página
 *   prerenderizada dejaría afuera siempre las mismas preguntas.
 * - Si a una ficha le falta un dato, falta esa tarjeta y esa pregunta. Tampoco hay
 *   pregunta si no se juntan tres **distractores**: hacen falta cuatro fichas. Un
 *   catálogo vacío da un mazo y un quiz vacíos.
 * - **Errores:** no agrega ninguno. Un fallo de `catalogo` se propaga (ADR 0026).
 */

/** Una afirmación de verdadero o falso sobre una ficha. */
export type Tarjeta = {
  /** Estable: depende de la ficha y del campo, no del resto del catálogo. */
  id: string;
  /** El frente. */
  afirmacion: string;
  esVerdadera: boolean;
  /** El dorso: lo que dice la ficha, sea verdadera o falsa la afirmación. */
  datoCorrecto: string;
  /** La ficha de origen. El capítulo se deriva de su `tipo` (ADR 0034). */
  ficha: FichaDeOrigen;
};

/** Una pregunta del quiz, con su respuesta: la partida se corrige en el navegador. */
export type Pregunta = {
  /** Estable, igual que el de la tarjeta. */
  id: string;
  /** No nombra a la entidad cuando ella es la respuesta. */
  enunciado: string;
  /** Siempre cuatro, distintas y ya mezcladas. La pantalla las puede volver a mezclar. */
  opciones: string[];
  /** El texto de la única opción correcta. */
  correcta: string;
  /** Lo que dice la ficha, para mostrar después de responder. */
  datoCorrecto: string;
  /** La ficha de origen. Puede ser la respuesta: no se muestra antes de responder. */
  ficha: FichaDeOrigen;
};

export type Quiz = {
  /** Todas las que da el catálogo. Pueden ser menos que las de una partida, o ninguna. */
  preguntas: Pregunta[];
  /** Cuántas tiene una partida, como máximo. */
  preguntasPorPartida: number;
};

type FichaDeOrigen = Pick<Entidad, "tipo" | "slug" | "nombre">;

type Procer = Entidad<"procer">;

/** Lo que fijó el CTO (ADR 0031). */
const PREGUNTAS_POR_PARTIDA = 10;

/** Con la correcta, cuatro opciones. */
const DISTRACTORES = 3;

/** Cómo un campo de la ficha se vuelve tarjeta y pregunta. */
type Campo = {
  nombre: keyof Procer["datos"];
  /** Lo que responde una ficha, o `undefined` si le falta el dato. */
  respuesta: (procer: Procer) => string | undefined;
  afirmacion: (procer: Procer, respuesta: string) => string;
  enunciado: (procer: Procer) => string;
  datoCorrecto: (respuesta: string) => string;
  /** Si lo que se muestra de la ficha ya dice la respuesta: no hay nada que preguntar. */
  seDelata?: (procer: Procer) => boolean;
  /** Si la respuesta de `otro`, aun siendo distinta, no sería falsa sin dudas. */
  esDudosa?: (procer: Procer, otro: Procer) => boolean;
};

const CAMPOS: Campo[] = [
  {
    nombre: "anioDeNacimiento",
    respuesta: ({ datos }) => String(datos.anioDeNacimiento),
    afirmacion: ({ nombre }, anio) => `${nombre} nació en ${anio}.`,
    enunciado: ({ nombre }) => `¿En qué año nació ${nombre}?`,
    datoCorrecto: (anio) => `Nació en ${anio}.`,
  },
  {
    nombre: "anioDeMuerte",
    respuesta: ({ datos }) => datos.anioDeMuerte?.toString(),
    afirmacion: ({ nombre }, anio) => `${nombre} murió en ${anio}.`,
    enunciado: ({ nombre }) => `¿En qué año murió ${nombre}?`,
    datoCorrecto: (anio) => `Murió en ${anio}.`,
  },
  {
    // De quién habla el resumen.
    nombre: "resumen",
    respuesta: ({ nombre }) => nombre,
    afirmacion: ({ datos }, nombre) => `Estas líneas hablan de ${nombre}: «${datos.resumen}»`,
    enunciado: ({ datos }) => `¿De quién hablan estas líneas? «${datos.resumen}»`,
    datoCorrecto: (nombre) => `Hablan de ${nombre}.`,
    seDelata: ({ nombre, datos }) => nombraA(datos.resumen, nombre),
    esDudosa: ({ datos }, otro) => nombraA(datos.resumen, otro.nombre) || datos.resumen === otro.datos.resumen,
  },
];

/** El mazo, con hasta tres tarjetas por ficha. */
export async function obtenerMazo(): Promise<Tarjeta[]> {
  const proceres = await listarProceres();

  // Una de cada dos se intenta falsa, corrida de ficha en ficha para que ningún
  // campo salga siempre igual.
  const tarjetas = proceres.flatMap((procer, i) =>
    CAMPOS.flatMap((campo, j) => aTarjeta(campo, procer, (i + j) % 2 === 1 ? otrosDesde(proceres, i) : [])),
  );

  return porHuella(tarjetas, ({ id }) => id);
}

/** El quiz, con hasta tres preguntas por ficha. */
export async function obtenerQuiz(): Promise<Quiz> {
  const proceres = await listarProceres();
  const preguntas = proceres.flatMap((procer, i) =>
    CAMPOS.flatMap((campo) => aPregunta(campo, procer, otrosDesde(proceres, i))),
  );

  return { preguntas: porHuella(preguntas, ({ id }) => id), preguntasPorPartida: PREGUNTAS_POR_PARTIDA };
}

/** En un orden que no depende del que use `catalogo`. */
async function listarProceres(): Promise<Procer[]> {
  return (await listarPorTipo("procer")).toSorted((a, b) => comparar(a.slug, b.slug));
}

/**
 * La tarjeta de un campo, o ninguna si la ficha no la puede dar. Es falsa si
 * alguno de `otros` presta una respuesta que no sea también verdadera.
 */
function aTarjeta(campo: Campo, procer: Procer, otros: Procer[]): Tarjeta[] {
  const correcta = respuestaPropia(campo, procer);
  if (correcta === undefined) return [];

  const [falsa] = respuestasAjenas(campo, procer, correcta, otros);

  return [
    {
      id: idDe(campo, procer),
      afirmacion: campo.afirmacion(procer, falsa ?? correcta),
      esVerdadera: falsa === undefined,
      datoCorrecto: campo.datoCorrecto(correcta),
      ficha: fichaDe(procer),
    },
  ];
}

/** La pregunta de un campo, o ninguna si la ficha no la puede dar o faltan distractores. */
function aPregunta(campo: Campo, procer: Procer, otros: Procer[]): Pregunta[] {
  const correcta = respuestaPropia(campo, procer);
  if (correcta === undefined) return [];

  const id = idDe(campo, procer);
  const distractores = porHuella(
    respuestasAjenas(campo, procer, correcta, otros),
    (respuesta) => `${id}:distractor:${respuesta}`,
  ).slice(0, DISTRACTORES);
  if (distractores.length < DISTRACTORES) return [];

  return [
    {
      id,
      enunciado: campo.enunciado(procer),
      // Con otra clave que la de arriba: los elegidos son los de huella más baja, y
      // con la misma la correcta quedaría casi siempre última.
      opciones: porHuella([correcta, ...distractores], (opcion) => `${id}:opcion:${opcion}`),
      correcta,
      datoCorrecto: campo.datoCorrecto(correcta),
      ficha: fichaDe(procer),
    },
  ];
}

/** Depende de la ficha y del campo, no del resto del catálogo. */
function idDe(campo: Campo, { slug }: Procer): string {
  return `${slug}:${campo.nombre}`;
}

function fichaDe({ tipo, slug, nombre }: Procer): FichaDeOrigen {
  return { tipo, slug, nombre };
}

/** La respuesta correcta, o `undefined` si no hay nada que preguntar. */
function respuestaPropia(campo: Campo, procer: Procer): string | undefined {
  return campo.seDelata?.(procer) ? undefined : campo.respuesta(procer);
}

/** Lo que responden los demás y es falso sin dudas para `procer`, sin repetir. */
function respuestasAjenas(campo: Campo, procer: Procer, correcta: string, otros: Procer[]): string[] {
  const respuestas = otros.filter((otro) => !campo.esDudosa?.(procer, otro)).map(campo.respuesta);

  return [...new Set(respuestas)]
    .filter((respuesta) => respuesta !== undefined)
    .filter((respuesta) => respuesta !== correcta);
}

/** Los demás, empezando por el siguiente, para que no preste siempre el mismo. */
function otrosDesde(proceres: Procer[], i: number): Procer[] {
  return [...proceres.slice(i + 1), ...proceres.slice(0, i)];
}

/**
 * Si un texto nombra a alguien por su apellido, que es como lo hace la prosa: el
 * resumen de Güemes dice «San Martín», no «José de San Martín».
 */
function nombraA(texto: string, nombre: string): boolean {
  const apellido = palabrasDe(nombre).at(-1);
  return apellido !== undefined && palabrasDe(texto).includes(apellido);
}

function palabrasDe(texto: string): string[] {
  return texto.match(/\p{L}+/gu) ?? [];
}

/**
 * Ordena por la huella de una clave: parece mezclado y es siempre igual. Sin esto,
 * lo de una misma ficha saldría junto y la correcta, siempre en el mismo lugar.
 */
function porHuella<T>(elementos: T[], claveDe: (elemento: T) => string): T[] {
  const huella = (elemento: T) => createHash("sha256").update(claveDe(elemento)).digest("hex");
  return elementos.toSorted((a, b) => comparar(huella(a), huella(b)));
}

/** Sin `localeCompare`, que depende del idioma de la máquina. */
function comparar(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}
