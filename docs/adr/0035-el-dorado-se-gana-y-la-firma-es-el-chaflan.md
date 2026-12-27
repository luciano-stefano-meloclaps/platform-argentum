# 0035 — El dorado se gana, y la firma pasa a ser el chaflán

- **Estado:** Aceptado — **supersede parcialmente** al
  [ADR 0033](0033-la-biblia-es-el-sistema-de-diseno.md): las filas «Lámina» y
  «Botón primario» de su tabla, y su sección «Correcciones de accesibilidad»
  entera
- **Fecha:** 2026-12-27
- **Decide:** el CTO, el uso del dorado, el chaflán y el botón de una línea, que
  vienen en su diseño; el `super-architect`, cómo se aplican acá y las
  correcciones de accesibilidad

## Decisión

Rige la versión de «La Biblia» copiada el 2026-12-27 en
[`docs/marca/system-argentum/`](../marca/system-argentum/). Trae tres cambios de
fondo:

1. **El dorado se gana.** Va solo en el Sol de Mayo y en lo que el lector
   consigue: ficha completa, puntos y camino a la liga Oro.
2. **La firma es el chaflán**: una línea de 1px con las esquinas cortadas a 16px.
   Reemplaza al doble filete, que deja de existir.
3. **El botón lleva una sola línea**, con la esquina redondeada a 4px.

Del ADR 0033 sigue vigente lo demás: la Biblia como única fuente, las pantallas
que se copian, el claro primero, cómo se aplica en el proyecto y el orden de la
migración.

### Qué color reemplaza al dorado

| Dónde | Antes | Ahora |
| ----- | ----- | ----- |
| Enlaces, foco, rótulos de sección y todo hover | `oro-700`, `oro-100` | `celeste-700`, `celeste-100` |
| Hover de un enlace de texto, que ya está en `celeste-700` | `texto` | `texto`, como en el tema |
| Selección de texto | `filete-oro` | `filete-celeste`, con el texto en `texto` |
| Marco de una tarjeta | `oro` | El color de su capítulo; sin capítulo, `marino` |
| Marco de portada, aros y filete corto | `filete-oro` | `filete-marino` |
| Sección actual de la barra | `oro-700` | Texto `marino`, subrayado `celeste-700` |
| Filtro o pestaña elegidos | `oro-700` sobre `oro-100` | Texto y borde `marino`, sobre `marino-100` |
| Línea de un campo y su ícono | `oro-700` | `texto-suave` |
| Línea que separa, incluida la de abajo de la barra | `filete-oro` | `linea`: es un divisor, no un filete |
| Romano de un capítulo | `oro-700` | El color del capítulo |
| Título del inicio | «capítulo» en `oro-700` | Todo en `texto` |
| Aviso | `oro-700` | `cobre` |

### Qué cuenta como «lo que se gana»

Fichas completas, puntos y ligas están fuera del MVP (ADR 0031). Entonces **hoy el
único dorado del sitio es el sol**, el grande y el chico del filete.

- **Recorrer no es ganar.** La barra de avance de Tarjetas y de Quiz va en
  `celeste`: dice por dónde vas, no qué lograste.
- **Acertar tampoco.** El acierto va en `laurel` y lo que queda para repasar, en
  `punzo`, también en el dorso de la tarjeta.
- **El rótulo «Respuesta»** y el de la afirmación van en `celeste`; la etiqueta
  del capítulo en el dorso, en `crema`.

Los tokens de oro se quedan: son del sistema y los va a usar el progreso.

### Cómo se aplica el chaflán

- **Uno por tarjeta, y ningún marco adentro.** La lámina pierde su triple marco:
  queda el tinte del capítulo, sin borde. El año pierde el recuadro, pero **sobre
  un retrato conserva el fondo `tarjeta`**: en el diseño va sobre un tinte liso, y
  sobre una foto no se leería.
- **El recorte va en una capa de fondo, nunca en el elemento que tiene el
  contenido.** `.ar-chaflan` usa `clip-path`, que corta todo lo que asoma: el
  anillo de foco, propio o de lo que hay adentro, y el área táctil agrandada. Acá
  el fondo recortado y la línea son dos capas sin eventos, detrás y encima del
  contenido, y el contenedor queda sin recortar.
- **Nada llega a la esquina:** la pieza lleva 12px de aire interior como mínimo.
- **No lleva sombra.** En el diseño el recorte se la come; al pasar el cursor, la
  tarjeta solo sube.

### El sol de las portadas

- Por debajo de 1200px va al 20%, detrás del texto.
- Desde 1200px va pleno **solo si tiene lugar propio**: ningún texto, botón ni
  enlace lo toca. Si no lo tiene, se corre, se achica o queda al 20%.

### Las superficies `noche`

La que lleva texto o controles, hoy el dorso de la tarjeta, lleva también
`data-tema="oscuro"`, como en el diseño. Así usa los colores del modo oscuro
aunque el sitio esté en claro, y las excepciones sobre `noche` dejan de hacer
falta. El atributo en `<html>` sigue sin ponerse hasta el cierre de la migración.

### Correcciones de accesibilidad

Medido con la fórmula de WCAG 2 sobre los valores de `argentum-tema.css`, claro /
oscuro. El piso es 4.5:1 en texto y 3:1 en bordes de controles, íconos y foco. Lo
marcado con ✗ no llega, y en esos puntos gana este ADR.

| Caso | Medida | Regla |
| ---- | ------ | ----- |
| Foco y enlaces en `celeste-700` | `fondo` 5.95 / 11.02; `superficie` 6.32 / 9.35; `tarjeta` 5.54 / 9.35 | Anillo de 2px, separado 3px |
| Los mismos sobre `noche` | ✗ 2.75 con los valores claros; 10.27 con los oscuros | `data-tema="oscuro"` en la pieza |
| Los mismos sobre el sol al 20% (en `tarjeta`) | 4.58 / 7.04 | Se puede |
| Hover del botón primario: `sobre-color` en `celeste-700` | 6.17 / 10.27 | Se puede |
| Hover del resto: `celeste-700` en `celeste-100` | 5.49 / 7.20 | Se puede |
| Borde de un control en `linea`: opción del quiz, filtro sin elegir | ✗ 1.31 a 1.49 / 1.54 a 1.81 | Va en `texto-suave` (5.28 / 6.81 o más) |
| Sección actual: `marino` contra el `texto` de las demás | ✗ 1.42 / 1.50 | El color no alcanza: lleva subrayado |
| Ese subrayado en `celeste` sobre `tarjeta` | ✗ 2.82 / 6.76 | Va en `celeste-700` (5.54 / 9.35) |
| Filtro elegido: `marino` en `marino-100`; su borde sobre `fondo` | 8.85 / 6.06; 10.73 / 9.64 | Además del color, la tilde |
| Ícono y marco de Geografía en `celeste` sobre `tarjeta` | ✗ 2.82 / 6.76 | Van en `celeste-700`. `celeste` queda para el rombo |
| Sobre el sol pleno: `texto`, `marino`, `celeste-700`, `texto-suave` | 4.89, ✗ 3.44, ✗ 1.91, ✗ 1.82 / ✗ 2.67, ✗ 1.78, ✗ 2.03, ✗ 1.48 | Nada que se lea o se toque va encima |
| Sobre el sol al 20%: `texto`; `marino`; `texto-suave` | 11.73 / 9.25; 8.26 / 6.16; ✗ 4.37 / 5.13 | `texto-suave` no va encima |
| Barra de avance: `celeste` contra `linea` | ✗ 2.15 / 4.40 | Lleva su cifra escrita al lado |
| Texto seleccionado: `texto-suave` sobre `filete-celeste` | ✗ 3.43 / 2.74 | La selección pone el texto en `texto` (9.21 / 4.93 en `tarjeta`) |
| Aviso en `cobre` sobre `tarjeta` | 5.81 / 7.00 | Con ícono y palabra |
| Dorso, con los valores oscuros: `crema`, `celeste`, `laurel`, `punzo` | 16.36, 7.43, 7.54, 6.91 | Se puede |
| Borde `sobre-color` de un botón sobre `noche` | ✗ 1.00 con los valores oscuros | Va en `crema` (16.36) |
| Texto de ejemplo de un campo | ✗ 3.11 a 3.22 / 4.17 a 4.43 | El sistema no lo define. Va en `texto-suave` |
| Cruz de cerrar y ojo de la contraseña, de 32×32px; enlaces de la barra y del pie | — | El área táctil es de 44×44px; el dibujo puede ser menor |

El chaflán, el marco de portada (2.41 / 2.80) y los adornos son ornamento: no
tienen que llegar a 3:1, y por eso nunca son lo único que informa.

La regla «el foco reemplaza al segundo filete» del 0033 ya no aplica: no hay
segundo filete.

## Contexto

El CTO cambió la Biblia después de la copia del 2026-12-24. Cuando se trajo la
versión nueva (#301), las pantallas del MVP ya estaban construidas con la anterior.
El ADR 0033 preveía revisarse si eso pasaba.

## Problema

El 0033 fija reglas que la versión nueva contradice: el foco en oro, el doble
filete, los rótulos dorados sobre `noche`. Como donde la copia choca con un ADR
gana el ADR, sin corregirlo el sitio no podía seguir al diseño.

## Alternativas consideradas

- **A. Un ADR nuevo que reemplace al 0033 en parte.**
- **B. Un ADR nuevo que lo reemplace entero**, repitiendo lo que no cambia.
- **C. Aplicar solo los colores** y dejar el doble filete para otro ticket.

## Trade-offs

| Alternativa | A favor | En contra | Costo de revertir |
| ----------- | ------- | --------- | ----------------- |
| A | Se ve qué cambió y qué no | Para lo visual se leen dos ADR | Bajo: estilos, sin datos |
| B | Uno solo para leer | Repite decisiones que nadie tocó | Bajo |
| C | Menos trabajo ahora | El doble filete es dorado y el sistema ya no trae sus tokens: habría que inventarle un color | Medio: las mismas pantallas, dos veces |

## Decisión elegida

La **A**. La tabla de accesibilidad se rehízo entera, así que para contraste se lee
una sola: la de acá.

## Motivo

El dorado y el marco son la misma decisión del CTO: separarlos deja al sitio en un
estado que ningún diseño describe.

Recortar en una capa aparte, y no el elemento como hace el diseño, no cambia lo
que se ve y conserva el anillo de foco, que es un requisito.

## Consecuencias

**Aceptamos:**
- Se retocan todas las pantallas del MVP, ya terminadas.
- Hasta que exista el progreso, el sitio se ve menos dorado que antes.
- El chaflán del código no es una copia literal del `.ar-chaflan` del sistema.

**Obtenemos:**
- El dorado va a significar algo cuando lleguen las fichas completas y los puntos.
- Un solo color de foco, y ninguna excepción de contraste en el dorso.

**Queda afuera, en tickets propios:** los cambios de **composición** de las
pantallas del CTO. El principal es el inicio: encabezado sin marco, con el
panorama ilustrado de la Argentina, los capítulos en columnas con una línea arriba
y un menú plegable en celular. Los textos de ese diseño que prometen lecciones,
cuentas o puntos no se copian (ADR 0031).

**Revisar si:**
- El CTO elige otra forma de botón
  ([`decisiones-pendientes.md`](../decisiones-pendientes.md) §15).
- Llega el progreso: ahí se define qué se gana y dónde vuelve el dorado.
- El CTO publica otra versión del sistema.
