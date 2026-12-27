# Aviso

Mensaje breve que confirma una acción (el «toast»). Tarjeta de papel con borde fino neutro; el tono va solo en el ícono; texto en Montserrat y, opcionalmente, una acción («Deshacer») y la cruz.

- Props: `tono` ("info" | "exito" | "aviso" | "error"), `children`, `accion` (texto corto), `icono`, `onCerrar`.
- Ubicación: abajo al centro, dentro de un contenedor con la clase `ag-avisos` (fijo, apila varios). Se cierra solo a los 4 segundos; los de error esperan a que el usuario los cierre.
- Una línea, sin título. Si hace falta explicar más, usá `Alerta` o `Modal`.
