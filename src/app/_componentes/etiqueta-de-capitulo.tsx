import type { Capitulo } from "../capitulos";

/* Sobre `noche` va en crema, y no en el color del capítulo, porque así lo decide el ADR 0035. */
const SOBRE_NOCHE = { texto: "text-ar-crema", rombo: "text-ar-crema", tinte: "" };

/** El capítulo de una entidad, en su color y con su rombo. La llevan la lámina, la ficha y la tarjeta. */
export function EtiquetaDeCapitulo({
  capitulo,
  sobreNoche = false,
}: Readonly<{ capitulo: Capitulo; sobreNoche?: boolean }>) {
  const { nombre } = capitulo;
  const color = sobreNoche ? SOBRE_NOCHE : capitulo.color;

  return (
    <p
      className={`flex items-center gap-2 rounded-ar-s border border-current px-2 py-1 font-ar-rotulo text-ar-s font-semibold tracking-ar whitespace-nowrap uppercase ${color.texto} ${color.tinte}`}
    >
      <span aria-hidden="true" className={`ar-rombo ${color.rombo}`} />
      {nombre}
    </p>
  );
}
