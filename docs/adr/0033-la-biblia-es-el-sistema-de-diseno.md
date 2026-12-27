# 0033 — «La Biblia» es el sistema de diseño, y las pantallas del CTO se copian

- **Estado:** Aceptado — supersedido parcialmente por
  [0035](0035-el-dorado-se-gana-y-la-firma-es-el-chaflan.md): el dorado queda solo
  para el sol y lo que se gana, el chaflán reemplaza al doble filete (filas
  «Lámina» y «Botón primario» de la tabla), y la sección «Correcciones de
  accesibilidad» se lee allá, entera
- **Supersede** al [ADR 0032](0032-el-sistema-de-diseno-argentum-es-la-fuente.md)
- **Fecha:** 2026-12-24
- **Decide:** el CTO, qué sistema rige y con qué modo sale; el
  `super-architect`, cómo se aplica acá y las correcciones de accesibilidad

## Decisión

1. **«La Biblia», del sistema «System Argentum», es la única fuente de lo
   visual** en todo el sitio. Reemplaza por completo al sistema del ADR 0032.
2. **Las pantallas que trae ese diseño se copian**: aspecto y composición. Son
   privadas y no se suben al repositorio, que es público; quien toma un ticket
   de pantalla se las pide a la sesión principal.
3. **Sale primero el modo claro.** El oscuro queda declarado y apagado hasta que
   migren todas las pantallas. Se enciende con su botón, y ahí el claro sigue
   siendo el modo con el que abre el sitio: cambia solo si el lector lo elige, y
   esa elección se recuerda en su navegador.
4. **Se trabaja contra la copia** de
   [`docs/marca/system-argentum/`](../marca/system-argentum/): los valores son
   los de `argentum-tema.css`, la guía es `biblia.html` y las piezas armadas están
   en `componentes.html`. No se edita a mano.

Donde la copia choca con un ADR, gana el ADR.

### Qué cambia respecto del 0032

| Tema | Antes (0032) | Ahora |
| ---- | ------------ | ----- |
| Pantallas | Del diseño salía solo la composición | Se copian aspecto y composición |
| Capítulos | Todas las salas en azul | Un color y un ícono fijos por capítulo ([ADR 0034](0034-los-capitulos-se-derivan-del-tipo.md)) |
| Lectura | Literata | Lora, 400 y 600, con itálica 400 |
| Rótulos y botones | Montserrat 500, 600 y 700 | Montserrat 600, siempre en mayúsculas espaciadas |
| Títulos | Cormorant Garamond 600 | Cormorant Garamond 400 y 600, desde 22px |
| Lámina | Borde de estampilla dentado | Doble filete: un borde de 1px y otro 5px hacia adentro |
| Botón primario | Relleno `azul` | Relleno `marino`, con filete interior |
| Símbolo de la marca | Isotipo «Ag» y sol escalonado | Escarapela y Sol de Mayo |
| Verde y rojo | Solo en íconos y rombos | `laurel` y `punzo`, también en bordes, tintes y textos |
| Íconos | Phosphor | Phosphor en peso Light; relleno, solo para lo ya activado |

### Cómo se aplica en este proyecto

Del 0032 sigue valiendo esto:

- **Vocabulario.** Mandan los nombres de `CONTEXT.md`. La ficha «como una
  figurita» de la Biblia es la **lámina** y el ítem del listado; su flashcard es
  la **tarjeta**; su categoría es el **capítulo**.
- **Voz.** La sección «Voz» rige la **interfaz**. La prosa de las fichas sigue en
  el ADR 0012 y la skill `voz-narrativa`.
- **Alcance.** Que el diseño muestre algo no lo agrega al producto. Racha,
  puntos, ligas, avance y guardar siguen fuera del MVP, y ninguna pantalla
  afirma lo que el catálogo no sostiene (ADR 0031).
- **Íconos.** Se copian como **SVG inline**, con su atribución (licencia MIT). No
  se instala el paquete.
- **Fuentes.** Se cargan con `next/font/google`, nunca con el `@import` de
  `argentum-tema.css`.
- **Código.** La copia es **especificación**: los componentes se escriben en
  React con Tailwind.
- **Piso.** WCAG AA medido, texto de 11px como mínimo y objetivos táctiles de
  44×44px. La escala de la Biblia empieza en 12px, así que una pantalla que la
  usa nunca baja de ahí.

Y se suma:

- **Nombres.** Cada variable conserva su nombre con el prefijo `ar-`, porque los
  tokens viejos usan algunos de los mismos nombres con otros valores.
- **El resumen de cada ficha se muestra entero** en el listado. El diseño lo
  corta a dos líneas, y en la ficha de Roca ese corte cambiaba lo que se
  entendía.
- **La versión para celular** no viene en el diseño: la resuelve el
  `frontend-specialist` con el `brand-specialist`.

### Correcciones de accesibilidad

Medido con la fórmula de WCAG 2 sobre los valores de `argentum-tema.css`. **Todo
texto del sistema llega a 4.5:1 en los dos modos** sobre `fondo`, `superficie`,
`tarjeta` y los tintes; el par más justo es `texto-suave` sobre `marino-100`, con
4.68. Quedan afuera `oro` y `celeste` base, que el propio sistema reserva para
trazos. No llega lo que sigue, y en estos puntos gana este ADR:

| Caso | Claro | Oscuro | Regla |
| ---- | ----: | -----: | ----- |
| Anillo de foco en `oro` sobre `tarjeta` | 2.90 | 4.61 | El anillo va en `oro-700` (5.74 / 7.49), de 2px y separado 3px. Sobre `noche` va en `oro` (5.26 / 5.06), porque ahí `oro-700` da 2.65 en claro |
| `oro` en un trazo o ícono que informa: sección actual, filtro elegido, borde de un campo | 2.90 en `tarjeta`, 2.86 en `oro-100` | 4.61, 3.80 | Va en `oro-700`. `oro` queda para el ornamento |
| `celeste` en el ícono y el borde de Geografía | 2.82 en `tarjeta`, 2.79 en su tinte | 6.76, 5.20 | Van en `celeste-700` (5.54 y 5.49 en claro). `celeste` queda para el rombo y los filetes |
| Borde de un control en `linea`: opción del quiz, filtro | 1.31 a 1.49 | 1.54 a 1.81 | Va en `texto-suave`, como el botón neutro del sistema (5.28 o más). `linea` es solo divisor |
| `oro-700`, `celeste-700` y `texto-suave` sobre `noche` | 2.65, 2.75, 2.89 | 7.48 o más | Sobre `noche` solo van `crema`, `oro` y `celeste` |
| Borde `sobre-color` de un botón sobre `noche` | 16.98 | **1.00** | Va en `crema` (16.36 en oscuro): en ese modo los dos valores son el mismo y el borde desaparece |
| Texto de ejemplo de un campo | 3.11 a 3.22 | 4.17 a 4.43 | El sistema no lo define y se mide lo que pone Tailwind. Va en `texto-suave` |
| Cruz de cerrar, de 32×32px; enlaces de la barra y del pie | — | — | El área táctil es de 44×44px; el dibujo puede ser menor |

Dos reglas más, que no son de contraste:

- **El foco reemplaza al segundo filete.** Los dos usan `outline`, y un elemento
  tiene uno solo: con foco se ve el anillo, y sin foco, el filete.
- **La barra de avance lleva su cifra escrita al lado.** Entre `oro` y su riel
  `linea` hay 2.21 en claro.

El segundo filete, los adornos y el marco de las tarjetas son ornamento: no
tienen que llegar a 3:1, y por eso nunca son lo único que informa.

## Contexto

El ADR 0032 se aprobó el 2026-12-23. Del sistema que adoptó migraron la base y la
barra (#271 y #125); ninguna otra pantalla. Un día después el CTO entregó un
diseño nuevo, con guía, componentes y pantallas terminadas.

## Problema

Dos sistemas distintos reclamaban ser la fuente, y del diseño de pantallas se
tomaba solo la composición. Había que fijar cuál manda antes de construir las
pantallas que faltan.

## Alternativas consideradas

- **A. Reemplazar todo** el sistema del 0032.
- **B. Usar el nuevo solo en las pantallas que trae** y conservar el 0032 en las
  demás.
- **C. Seguir con el 0032** y tomar del diseño solo la composición.

## Trade-offs

| Alternativa | A favor | En contra | Costo de revertir |
| ----------- | ------- | --------- | ----------------- |
| A | Una sola fuente, y las pantallas ya están dibujadas con ella | Se descartan la base y la barra recién hechas | Medio: tokens y pantallas; no toca datos |
| B | No se rehace la barra | Dos identidades en un mismo sitio | Medio |
| C | No se rehace nada | Cada pantalla se vuelve a dibujar con otra paleta, y no es lo que pidió el CTO | Bajo |

## Decisión elegida

La **A**, con la migración en este orden:

1. **Base y barra.** Entran los tokens nuevos en los dos modos, los adornos y la
   barra. Se retiran los tokens del 0032 y Literata, que solo usaba esa base. Los
   de la v2 se quedan: los usan las pantallas sin migrar.
2. **Pantallas.** Cada una migra entera en su ticket. Ninguna mezcla dos juegos
   de tokens.
3. **Cierre.** Se borran los tokens de la v2 y se enciende el modo oscuro con su
   botón.

## Motivo

El CTO decide la identidad. Cambiar ahora cuesta una base y una barra; después de
construir las pantallas del MVP, habría costado todas.

Que el sitio abra en claro sin mirar la preferencia del sistema operativo sigue a
la Biblia, que define el claro como modo por defecto. Lo decidió el
`super-architect` y se cambia en una línea.

## Consecuencias

**Aceptamos:**
- La base del 0032 y el aspecto de la barra se rehacen a un día de entregados.
- Las opciones del quiz y los filtros se ven con un borde más marcado que en el
  diseño.
- La copia del repositorio puede atrasarse respecto del original.
- Quien usa su sistema operativo en modo oscuro ve el sitio claro hasta que toca
  el botón.

**Obtenemos:**
- Una sola fuente, con las pantallas del MVP ya dibujadas.
- Un juego de tokens intermedio menos: el del 0032 no llegó a las pantallas.

**Deuda técnica asumida:**
- Hasta el cierre conviven los tokens de la v2 y los nuevos. La equivalencia está
  en la skill `identidad-argentum`.

**Revisar si:**
- El CTO publica otra versión del sistema.
- La aplicación usa más de veinte íconos distintos: ahí se evalúa instalar
  `@phosphor-icons/react`.
