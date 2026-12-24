# Filtro

Chip para elegir una sala (categoría) en el álbum, el repaso o el panel admin. Borde de 1.5px, ícono y letra en `azul-texto` —el mismo para todas las salas—, sobre un fondo tenue apenas azulado (7%; 13% en hover). La sala se reconoce por su ícono y su nombre. Sin fichas va sin fondo.

- Props: `sala` ("proceres" | "monumentos" | "paisajes" | "comidas" | "fechas" | "animales"), `icono` (Phosphor de la sala, 20 px), `children` (nombre), `cantidad` (fichas de la sala, en una píldora tenue), `elegido`, `vacio` (sin fichas: borde punteado gris, no se puede tocar), `onClick`.
- **Elegido**: se suma un segundo borde por fuera, separado 3px, y el ícono pasa a un tilde relleno (`CheckCircle`).
- **Hover**: el segundo borde aparece tenue.
- Se pueden elegir varios a la vez. En fila usá la clase `ag-filtros` (gap `espacio-4`).
- Alto mínimo 44px (táctil).
