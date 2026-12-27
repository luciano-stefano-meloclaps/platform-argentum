# OpcionQuiz

Opción de respuesta tipo Kahoot con el mismo lenguaje que los filtros: borde de 1.5px, ícono de la sala a la izquierda, la respuesta y la letra en Cormorant cursiva dentro de un círculo fino a la derecha, todo en `azul-texto` (el mismo para todas las salas), sobre un fondo tenue apenas azulado (7%; 13% en hover). Las descartadas van sin fondo. Va dentro de `GrillaQuiz`.

- Props: `sala` (o pasala una vez en `GrillaQuiz`), `icono` (Phosphor de la sala, 24 px), `letra` (A–D), `estado` ("normal" | "elegida" | "correcta" | "incorrecta" | "descartada"), `children` (la respuesta), más props de `<button>`.
- Las cuatro opciones de una pregunta son iguales; las distingue la letra.
- **Hover**: aparece tenue el segundo borde. **Elegida**: segundo borde por fuera (3px) y el ícono pasa a tilde relleno, como un filtro elegido.
- **Al corregir** (todas `disabled`): la correcta con doble borde, tilde verde (`laurel`) y «✓ Correcta»; la elegida errónea con cruz roja (`vino`) y «✗ Incorrecta». El verde y el rojo van **solo en el ícono**; las demás `descartada`, con borde punteado gris como un filtro sin fichas.
- Texto en `opcion` (Montserrat 16/22, 600), de hasta ~40 caracteres. Alto mínimo 72px.
