# Ficha

Ficha de colección con borde de estampilla: cada entidad (prócer, monumento, comida…) es una figurita numerada del álbum Argentum.

- Props: `sala` ("proceres" | "monumentos" | "paisajes" | "comidas" | "fechas" | "animales": todas en `azul-texto`: la sala se reconoce por el rótulo), `tono` (heredado: "azul" | "oro"), `numero` (se muestra como «Nº 012»), `categoria`, `titulo`, `bajada`, `valor` (un año o dato corto, como el valor de una estampilla), `imagen` + `alt` (si falta, se dibuja la ilustración Deco de su sala, en una sola tinta: sol para Próceres, rascacielos con cúpula para Monumentos, cordillera con sol para Paisajes, empanada con repulgue para Comidas, escarapela para Fechas, hornero y su nido para Animales), `bloqueada` + `pista` (ficha por descubrir), `onClick` (la vuelve botón).
- Todas las fichas usan el mismo azul (marco, sol y rótulo) sobre ventana `crema-honda`; la sala se lee en el rótulo.
- Tamaño fijo de 216 × 300 px (múltiplos de 12 para que el dentado cierre parejo). En grilla, usá la clase `ag-album` o un gap de `espacio-4`.
- Nombre en `titulo-s`; bajada en `cuerpo-s`, de una o dos líneas (se corta a dos).
- Las fichas bloqueadas muestran «?» y «Por descubrir»: nunca adelantes el nombre.
