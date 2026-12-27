# Boton

Botón de acción con forma de marquesina de teatro de la Avenida de Mayo: esquinas apenas redondeadas (`radio-suave`), MAYÚSCULAS espaciadas y un filete fino interior. Dos variantes de la misma familia.

- `primario`: relleno `azul` con letra `on-azul`. Una sola acción primaria por pantalla («Empezar el juego», «Gran función»).
- `secundario`: sin relleno; borde y letra del mismo color, `azul-texto` («Repasar tarjetas»).
- `peligro`: relleno `tinta` con letra `crema`, solo para la acción principal de un diálogo destructivo («Borrar ficha»). El título del diálogo es el que avisa qué se pierde.
- Props: `variante` ("primario" | "secundario" | "peligro"), `children` (el texto), más cualquier prop de `<button>` (`onClick`, `disabled`…).
- Escribí el texto en minúscula normal, con voseo: «Jugá de nuevo». El componente lo pasa a mayúsculas.
- Sin sombras ni degradados.
