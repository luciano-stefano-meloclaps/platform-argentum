# Campo

Campo de formulario con su etiqueta, ayuda y error: registro, login, búsqueda y el panel admin.

- **Forma**: 44px de alto, fondo `papel`, borde de 1.5px en `linea-fuerte`, `radio-suave`. Etiqueta arriba en Montserrat 13/600; ayuda abajo en 12px `tinta-suave`.
- **Estados**: hover oscurece el borde; foco en `azul-texto` con un halo suave; error con borde de 2px en `tinta`, el mensaje debajo y una cruz roja (`vino`) como único toque de color; inactivo con fondo `crema-honda` y borde punteado.
- Props: `etiqueta`, `ayuda`, `error` (texto: reemplaza a la ayuda), `opcional` (marca «Opcional»), `icono` (a la izquierda, 18 px), `como` ("input" | "textarea" | "select"), `opciones` (para select: textos o `{ valor, etiqueta }`), más cualquier prop del control (`value`, `onChange`, `type`, `placeholder`, `disabled`…).
- El área de texto usa Literata, para que lo escrito se lea como texto.
- Errores en voseo y con la solución: «Falta el dominio: por ejemplo, @gmail.com». Mostralos al salir del campo o al enviar, no mientras se escribe.
- Varios campos en columna: clase `ag-formulario` (gap `espacio-4`).
