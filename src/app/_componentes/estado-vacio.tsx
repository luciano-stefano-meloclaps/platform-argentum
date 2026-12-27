import type { ReactNode } from "react";

/** Lo que se ve cuando no hay nada que mostrar: qué pasa y, si hay, cómo seguir. */
export function EstadoVacio({
  titulo,
  children,
  accion,
}: Readonly<{ titulo: string; children: ReactNode; accion?: ReactNode }>) {
  return (
    <div className="flex flex-col items-center gap-3 py-12 text-center">
      <h2 className="font-ar-titulo text-ar-2xl text-balance">{titulo}</h2>
      <p className="text-pretty text-ar-texto-suave italic">{children}</p>
      {accion}
    </div>
  );
}
