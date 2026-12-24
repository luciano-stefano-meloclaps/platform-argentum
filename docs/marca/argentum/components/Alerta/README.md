# Alerta

Mensaje dentro de la página, en el lugar donde pasa algo: una novedad, un logro, algo pendiente o un error. Tarjeta de papel con borde fino neutro (`linea-fuerte`); el tono se ve **solo en el ícono**. Título en Montserrat y texto en Literata, ambos en `tinta`.

- Props: `tono` ("info" | "exito" | "aviso" | "error"), `titulo`, `children` (texto), `accion` (un `Boton`, opcional), `icono` (para reemplazar el ícono del tono), `onCerrar` (muestra la cruz).
- Color del ícono: info `azul-texto`, éxito `laurel`, aviso `oro-texto`, error `vino`. Bordes, fondo y texto nunca toman el color del tono.
- Error y aviso se anuncian a los lectores de pantalla (`role="alert"`); info y éxito, con `role="status"`.
- Para mensajes que aparecen y se van solos usá `Aviso`.
- Voz: corta y en voseo. En un error, decí qué pasó y qué hacer: «Revisá tu conexión e intentá de nuevo».
