import { obtenerPorSlug, type Entidad } from "../../../catalogo/catalogo.ts";
import type { Capitulo } from "../../capitulos";
import { imagenDe, type Imagen } from "../../imagenes-pendientes.datos.ts";
import { obtenerCapitulosDelCatalogo, type CapituloDelListado } from "../listado-catalogo.datos.ts";

/**
 * La vista-modelo de la ficha (ADR 0029). **Datos reales**, del módulo
 * `catalogo`.
 */

/** Una entidad tal como la muestra su ficha, sea del tipo que sea. */
export type Ficha = {
  nombre: string;
  resumen: string;
  capitulo: Capitulo;
  /** El mismo que en el listado: «001». */
  numero: string;
  /** `undefined` si todavía no lo tiene. */
  retrato: Retrato | undefined;
  datos: { etiqueta: string; valor: string }[];
  lectura: { titulo: string; parrafos: string[] }[];
};

export type Retrato = Imagen & {
  credito: string;
  licencia: string;
  /** Se muestra sin recortar, aunque no llene el marco. */
  entero: boolean;
};

type DatosDeProcer = Entidad<"procer">["datos"];

/**
 * El título de cada campo en la ficha, o `undefined` si va en la portada, que no
 * lo necesita.
 *
 * Está completo a propósito (ADR 0016, Regla 7): si el descriptor suma o pierde
 * un campo, esto no compila hasta decidir qué se hace con él.
 */
const TITULOS_DE_PROCER = {
  nombreCompleto: "Nombre completo",
  anioDeNacimiento: "Nació",
  anioDeMuerte: "Murió",
  contexto: "Contexto",
  semblanza: "Semblanza",
  resumen: undefined,
  imagen: undefined,
} satisfies Record<keyof DatosDeProcer, string | undefined>;

/** También completo: una licencia nueva no compila hasta tener su nombre. */
const LICENCIAS = {
  "dominio-publico": "Dominio público",
} satisfies Record<DatosDeProcer["imagen"]["licencia"], string>;

/**
 * Las entidades, por slug, cuyo retrato no se puede recortar al marco. El de San
 * Martín es un óvalo que llega hasta los bordes: recortado, queda mutilado.
 */
const RETRATOS_ENTEROS = new Set(["jose-de-san-martin"]);

/**
 * La ficha curada separa los párrafos con una línea en blanco (ADR 0030).
 *
 * La raya de un inciso queda pegada a su palabra con un carácter invisible: si
 * no, el navegador puede dejarla sola en el borde del renglón.
 */
function aParrafos(texto: string): string[] {
  return texto
    .replace(/(?<=\S)—/g, "\u2060—")
    .replace(/—(?=\S)/g, "—\u2060")
    .trim()
    .split(/\n{2,}/);
}

function retratoDe(entidad: Entidad): Retrato | undefined {
  const imagen = imagenDe(entidad);
  if (imagen === undefined) return undefined;

  const { credito, licencia } = entidad.datos.imagen;
  return { ...imagen, credito, licencia: LICENCIAS[licencia], entero: RETRATOS_ENTEROS.has(entidad.slug) };
}

/** Lo que cambia con el tipo: qué datos y qué prosa tiene. */
function camposDe(entidad: Entidad): Pick<Ficha, "datos" | "lectura"> {
  switch (entidad.tipo) {
    case "procer": {
      const { nombreCompleto, anioDeNacimiento, anioDeMuerte, contexto, semblanza } = entidad.datos;
      const titulos = TITULOS_DE_PROCER;

      return {
        datos: [
          { etiqueta: titulos.nombreCompleto, valor: nombreCompleto },
          { etiqueta: titulos.anioDeNacimiento, valor: String(anioDeNacimiento) },
          ...(anioDeMuerte === undefined ? [] : [{ etiqueta: titulos.anioDeMuerte, valor: String(anioDeMuerte) }]),
        ],
        lectura: [
          ...(contexto === undefined ? [] : [{ titulo: titulos.contexto, parrafos: aParrafos(contexto) }]),
          { titulo: titulos.semblanza, parrafos: aParrafos(semblanza) },
        ],
      };
    }
  }
}

/**
 * Una entidad en la forma de su ficha. El capítulo y el número salen del
 * listado, que es quien numera.
 */
export function aFicha(entidad: Entidad, capitulos: CapituloDelListado[]): Ficha {
  for (const capitulo of capitulos) {
    const enElListado = capitulo.entidades.find(({ slug }) => slug === entidad.slug);

    if (enElListado !== undefined) {
      return {
        nombre: entidad.nombre,
        resumen: entidad.datos.resumen,
        capitulo,
        numero: enElListado.numero,
        retrato: retratoDe(entidad),
        ...camposDe(entidad),
      };
    }
  }

  throw new Error(`La entidad «${entidad.slug}» existe, pero no está en el listado del catálogo.`);
}

/** La ficha de ese slug, o `undefined` si no existe. */
export async function obtenerFicha(slug: string): Promise<Ficha | undefined> {
  const [entidad, capitulos] = await Promise.all([obtenerPorSlug(slug), obtenerCapitulosDelCatalogo()]);

  return entidad && aFicha(entidad, capitulos);
}
