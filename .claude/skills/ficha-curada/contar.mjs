/**
 * Cuenta el ritmo y la extensión de la prosa de una ficha, contra los rangos de
 * `voz-narrativa` §2. Si esos rangos cambian, se cambian acá también.
 *
 *   node .claude/skills/ficha-curada/contar.mjs contenido/procer/<slug>.ts
 *
 * Sale con código 1 si algo queda fuera de rango. No juzga la prosa ni valida
 * los datos: de eso se ocupan la pasada final de `voz-narrativa` y la
 * importación.
 *
 * Es `.mjs` y no `.mts` porque `tsconfig.json` no incluye los directorios que
 * empiezan con punto, y el lint con tipos rechaza un `.mts` que quede afuera.
 */
import path from "node:path";
import { pathToFileURL } from "node:url";

const EXTENSION = { contexto: [160, 220], semblanza: [150, 300] };
const RESUMEN_MAXIMO = 280;
const MEDIA = [22, 42];
const ORACION_MAXIMA = 55;
const ORACION_CORTA = 20;
/** «Al menos una corta cada cinco»: cuatro largas seguidas es lo más que se admite. */
const RACHA_MAXIMA = 4;

/** Una palabra es un tramo entre espacios que tiene alguna letra o cifra. */
const contarPalabras = (texto) =>
  texto.split(/\s+/).filter((tramo) => /[\p{L}\p{N}]/u.test(tramo)).length;

/**
 * Corta donde un signo de cierre va seguido de espacio y de un comienzo de
 * oración. Una abreviatura seguida de mayúscula («Dr. Paso») corta de más: por
 * eso la salida muestra cada oración con su largo.
 */
const separarOraciones = (texto) =>
  texto.split(/(?<=[.!?…][»)]?)\s+(?=[«¿¡—(]*[\p{Lu}\p{N}])/u).filter((oracion) => oracion.trim() !== "");

const archivo = process.argv[2];

if (archivo === undefined) {
  console.error("Uso: node .claude/skills/ficha-curada/contar.mjs contenido/<tipo>/<slug>.ts");
  process.exit(1);
}

const { default: ficha } = await import(pathToFileURL(path.resolve(archivo)).href);
const { datos } = ficha;
let fallas = 0;

function informar(rotulo, valor, cumple, limite) {
  if (!cumple) fallas += 1;
  console.log(`  ${cumple ? "ok   " : "FALLA"} ${rotulo}: ${valor} (${limite})`);
}

console.log(`\n${ficha.nombre}\n\nresumen`);
informar("caracteres", datos.resumen.length, datos.resumen.length <= RESUMEN_MAXIMO, `hasta ${RESUMEN_MAXIMO}`);

for (const [campo, [minimo, maximo]] of Object.entries(EXTENSION)) {
  console.log(`\n${campo}`);

  // El descriptor deja `contexto` opcional, pero una ficha nueva lo lleva.
  if (datos[campo] === undefined) {
    informar("campo", "ausente", false, "obligatorio en una ficha nueva");
    continue;
  }

  const oraciones = separarOraciones(datos[campo]);
  const largos = oraciones.map(contarPalabras);
  const palabras = contarPalabras(datos[campo]);
  const media = palabras / largos.length;
  const maxima = Math.max(...largos);
  let racha = 0;
  let rachaMasLarga = 0;

  for (const largo of largos) {
    racha = largo <= ORACION_CORTA ? 0 : racha + 1;
    rachaMasLarga = Math.max(rachaMasLarga, racha);
  }

  informar("palabras", palabras, palabras >= minimo && palabras <= maximo, `${minimo} a ${maximo}`);
  informar("media por oración", media.toFixed(1), media >= MEDIA[0] && media <= MEDIA[1], `${MEDIA[0]} a ${MEDIA[1]}`);
  informar("oración más larga", maxima, maxima <= ORACION_MAXIMA, `hasta ${ORACION_MAXIMA}`);
  informar("largas seguidas", rachaMasLarga, rachaMasLarga <= RACHA_MAXIMA, `hasta ${RACHA_MAXIMA}`);

  oraciones.forEach((oracion, i) => {
    console.log(`    ${String(largos[i]).padStart(3)}  ${oracion.replace(/\s+/g, " ").slice(0, 70)}`);
  });
}

console.log(fallas === 0 ? "\nTodo en rango." : `\n${fallas} fuera de rango.`);
process.exit(fallas === 0 ? 0 : 1);
