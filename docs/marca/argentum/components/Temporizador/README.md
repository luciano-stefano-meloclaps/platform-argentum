# Temporizador

Cuenta regresiva de cada pregunta del quiz, como en Kahoot. Un aro que se vacía y el número de segundos en Cormorant al centro.

- Props: `segundos` (los que quedan), `total` (por defecto 20), `urgente` (desde cuántos segundos se pone en `vino`; por defecto 5).
- Aro en `azul-texto` sobre un riel `linea`; en la zona urgente solo el aro pasa a `vino`; el número sigue en `tinta`.
- El componente solo dibuja: el conteo lo lleva la pantalla del juego (un `setInterval` que baja `segundos`).
- Va arriba a la derecha de la pregunta, junto al `Progreso` en pasos. Con `prefers-reduced-motion` el aro salta de a un segundo, sin animar.
