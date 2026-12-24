import type { Capitulo } from "../capitulos";

/** El capítulo de una entidad, en su color y con su rombo. La llevan la lámina y la ficha. */
export function EtiquetaDeCapitulo({ capitulo }: Readonly<{ capitulo: Capitulo }>) {
  const { nombre, color } = capitulo;

  return (
    <p
      className={`flex items-center gap-2 rounded-ar-s border border-current px-2 py-1 font-ar-rotulo text-ar-s font-semibold tracking-ar whitespace-nowrap uppercase ${color.texto} ${color.tinte}`}
    >
      <span aria-hidden="true" className={`ar-rombo ${color.rombo}`} />
      {nombre}
    </p>
  );
}
