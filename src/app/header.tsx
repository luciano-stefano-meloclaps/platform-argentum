import { Barra, type UbicacionEnLaBarra } from "./barra.tsx";

/**
 * La barra suelta arriba de una pantalla **sin migrar**, alineada a la columna de
 * esas pantallas y sobre su mismo fondo.
 *
 * Es de transición. Una pantalla migrada pone `Barra` en su propio ancho, o usa
 * `Portada`; cuando migre la última, este archivo se borra (#273).
 */
export function Header(ubicacion: UbicacionEnLaBarra) {
  return (
    <header>
      <div className="mx-auto max-w-5xl px-4 pt-2 md:pt-6">
        <Barra {...ubicacion} />
      </div>
    </header>
  );
}
