# EstadoContenido

Estado de moderación de una ficha, pregunta o aporte de un usuario, para el panel admin y la vista del autor. Misma forma que `Etiqueta`, con borde neutro y texto en `tinta`; el estado se ve **solo en el ícono**.

- Props: `estado` ("verificada" | "moderacion" | "rechazada"), `icono` (opcional: por defecto `SealCheck`, `Clock` y `Prohibit`), `children` (opcional: por defecto «Verificada», «En moderación», «Rechazada»).
- Color del ícono: verificada `laurel`, en moderación `oro-texto`, rechazada `vino`.
- Solo admin y superadmin cambian el estado; el resto de los usuarios lo ven.
