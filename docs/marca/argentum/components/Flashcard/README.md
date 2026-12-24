# Flashcard

Tarjeta de repaso que se da vuelta. El dorso no muestra solo la respuesta: repite la pregunta y la explica, así la tarjeta se entiende sola.

- **Anverso** (papel): `Medalla` con el ícono de la categoría, `Rotulo` de la categoría, la pregunta en `cita` y la pista «Tocá para dar vuelta».
- **Dorso** (`azul`): arriba, el ícono y la categoría en `on-azul`; el eco de la pregunta en cursiva chica; un `Filete` dorado con sol; la respuesta en `titulo-m` y `oro`; el `contexto` en `cuerpo-s` y `on-azul`, y el `detalle` en `rotulo` dorado.
- Props: `pregunta`, `respuesta`, `contexto` (1–2 oraciones que explican la respuesta; se corta a 3 líneas), `detalle` (fecha · lugar), `categoria`, `sala` (color del rótulo de categoría), `icono` (Phosphor, peso `fill`), `tono` del rótulo, `volteada` + `onVoltear` para controlarla desde afuera.
- Medida: 340 × 300 px (la misma altura que la ficha). En pantallas angostas ocupa el ancho disponible.
- Respuestas de hasta ~5 palabras; contexto de hasta ~140 caracteres.
- El dorso es la única excepción a la regla del dorado: `oro` sobre `azul`.
- Esquinas `radio-suave`; los dos filetes interiores van a 6px y a 10px. Respeta `prefers-reduced-motion`.
