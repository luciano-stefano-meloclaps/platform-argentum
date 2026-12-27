# Modal

Diálogo sobre la pantalla para lo que pide una decisión o un cierre: el final de una partida, confirmar un borrado, un formulario corto. La pantalla de atrás se vela.

- **Forma**: caja de papel con doble marco (línea `linea-fuerte` y filete interior dorado), esquinas `radio-suave`. Arriba y centrados: `Rotulo` dorado, título en Cormorant (28px) y un `Filete` dorado con rombo. Cuerpo en Literata. Acciones abajo a la derecha, sobre una línea fina.
- Props: `abierto`, `titulo`, `rotulo`, `tonoRotulo`, `children`, `acciones` (uno o dos `Boton`: el principal a la derecha), `onCerrar`, `tamano` ("normal" 560px | "chico" 420px), `enLinea` (para mostrarlo dentro de un contenedor, como en esta vista previa).
- Se cierra con la cruz, con Escape o tocando afuera. Llevá el foco al primer control al abrir y devolvelo al botón que lo abrió al cerrar.
- **Acciones destructivas** (borrar una ficha, expulsar a un usuario): el botón principal va con `variante="peligro"` (relleno `tinta`) y el título dice qué se pierde: «¿Borrar la ficha Palacio Barolo?».
- Un solo modal a la vez. Nunca abras un modal desde otro.
