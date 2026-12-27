# Pestanas

Pestañas para cambiar de vista dentro de una misma pantalla: Mis logros (álbum, ligas, repaso), el detalle de una sala, el panel admin.

- Props: `items` (lista de `{ id, etiqueta, icono?, cantidad? }`), `activa` (id), `onCambiar(id)`, `etiqueta` (nombre accesible).
- Texto Montserrat 14/600 en `tinta-suave`; la activa en `azul-texto` con un subrayado de 2px sobre la línea `linea`. La cantidad va en una cajita, como en los filtros.
- Entre 2 y 5 pestañas. Si no entran, la fila se desplaza de costado (en mobile).
- Para elegir salas que se combinan usá `Filtro`; las pestañas muestran una vista por vez.
