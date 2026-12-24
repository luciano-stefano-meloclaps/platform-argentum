# GrillaQuiz

Contenedor de las cuatro `OpcionQuiz` de una pregunta: grilla de 2 × 2 con gutter `espacio-4`, hasta 640px de ancho; por debajo de 520px pasa a una columna.

- Props: `sala` (se pasa a cada opción), `disposicion` ("grilla" | "lista" | "cruz" | "panel"), `etiqueta` (nombre accesible del grupo, por defecto «Opciones»), `children` (las cuatro `OpcionQuiz`). Con `panel`, además `categoria`, `progreso` y `pregunta`.
- Arriba va el rótulo de progreso en el color de la sala (`Rotulo` con `tono` = sala: «Paisajes · Pregunta 4 de 10») y el enunciado en el estilo `seccion`.
- Las cuatro opciones llevan el mismo `icono` (el de la categoría de la pregunta) y las letras A–D en orden fijo, para poder responder con el teclado.
- Al corregir, todas pasan a `disabled`: una `correcta`, a lo sumo una `incorrecta` y el resto `descartada`.


## Disposiciones

- `grilla` (por defecto): 2 × 2.
- `lista`: una columna, hasta 520px; cómoda en mobile y para respuestas largas.
- `cruz`: 2 × 2 con más aire, separada por dos filetes que se cruzan en un rombo.
- `panel`: el rótulo, la pregunta y la grilla dentro de un marco doble de papel.
