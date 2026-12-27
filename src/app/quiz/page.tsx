import type { Metadata } from "next";

import { Barra } from "../barra.tsx";
import { obtenerDatosDelQuiz } from "./quiz.datos.ts";
import { Quiz } from "./quiz.tsx";

/**
 * El quiz (ticket #268): una partida de hasta diez preguntas, de principio a fin.
 *
 * Next la prerenderiza en el build, igual que las tarjetas: las preguntas salen
 * siempre iguales, y el sorteo y la partida corren en el navegador.
 */
export const metadata: Metadata = {
  title: "Quiz | Argentum",
  description: "Jugá una partida de hasta diez preguntas sobre las fichas de Argentum.",
};

export default async function PaginaDelQuiz() {
  const quiz = await obtenerDatosDelQuiz();

  return (
    <div className="ar-pantalla">
      <div className="mx-auto flex max-w-295 flex-col gap-6 p-6 md:gap-12">
        <header>
          <Barra seccion="quiz" />
        </header>
        <main id="contenido" className="pb-12 max-md:-mx-3">
          <Quiz quiz={quiz} />
        </main>
      </div>
    </div>
  );
}
