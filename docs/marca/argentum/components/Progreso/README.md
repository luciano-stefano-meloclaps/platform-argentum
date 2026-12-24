# Progreso

Avance de una colección o de una partida.

- **Barra** (`variante="barra"`, por defecto): riel de papel con borde fino y relleno `azul-texto`; arriba, el rótulo y el porcentaje en Cormorant dorado. Para álbumes y metas: «Álbum de Próceres · 66%».
- **Pasos** (`variante="pasos"`): un rombo por pregunta, el motivo Deco del sistema. Hechos en `azul-texto`, el actual con borde y halo dorados, los pendientes solo con borde. Con `resultados`, cada rombo toma `laurel` (correcta) o `vino` (incorrecta): son marcas del tamaño de un ícono, el único lugar fuera de los íconos donde aparecen esos colores. La cifra muestra «4 de 10».
- Props: `valor`, `max`, `variante`, `actual` (pasos: la pregunta en curso), `resultados` (lista de "correcta" | "incorrecta"), `etiqueta`, `mostrarCifra`.
- Se anuncia como `role="progressbar"`.
