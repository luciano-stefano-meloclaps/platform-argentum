import type { ReactNode } from "react";

import { Barra, type UbicacionEnLaBarra } from "./barra.tsx";

/**
 * La portada con marco que abre una pantalla: la barra y, debajo, el título.
 * Solo la llevan las pantallas que la tienen en el diseño; en las demás, la
 * `Barra` va suelta arriba.
 *
 * `fondo` es el sol de atrás, que cada pantalla ubica y mide distinto.
 *
 * Es el `<header>` de la página: el `<main>` va después, como hermano, y sin
 * `id`. El `id="contenido"` de «Ir al contenido» lo pone este componente
 * debajo de la barra, para que el salto no se lleve puesto el título.
 *
 * Cuenta con los 24px de borde de página (`p-6`). En celular se come la mitad con
 * margen negativo: sin eso, a 320px no entran los tres destinos.
 */
export function Portada({
  fondo,
  children,
  ...ubicacion
}: UbicacionEnLaBarra & Readonly<{ fondo?: ReactNode; children: ReactNode }>) {
  return (
    <header className="relative overflow-hidden rounded-ar-marco bg-ar-tarjeta px-[clamp(--spacing(6),5vw,--spacing(18))] pt-8 max-md:-mx-3 max-md:-mt-3">
      {/* En celular el marco se corre 4px hacia afuera, para no tocar la escarapela ni su anillo de foco. */}
      <div aria-hidden="true" className="ar-marco max-md:inset-2" />
      {fondo}
      <Barra {...ubicacion} />
      <div id="contenido" className="relative">
        {children}
      </div>
    </header>
  );
}
