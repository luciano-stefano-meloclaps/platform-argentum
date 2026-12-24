# 0032 — El sistema de diseño Argentum es la fuente de la identidad visual

- **Estado:** **Superseded by 0033**
  ([ADR 0033](0033-la-biblia-es-el-sistema-de-diseno.md)). Supersedió a los ADR
  [0008](0008-identidad-visual-argentum.md),
  [0015](0015-identidad-visual-argentum-v2.md) y
  [0028](0028-dorado-brillante-solo-como-ornamento.md)
- **Fecha:** 2026-12-23
- **Decide:** el CTO; **redacta:** la sesión principal

## Decisión

El CTO la fijó así: «a partir de ahora esta es la biblia del diseño». Se refiere
al sistema de diseño **Argentum** publicado como
[artifact](https://claude.ai/artifact/H2aQFubZLtNdoagwmL5dmd).

1. **Ese sistema es la única fuente de la identidad visual:** concepto, color,
   tipografía, ornamento, componentes, espaciado, íconos y modos claro y oscuro.
2. **El repositorio guarda una copia textual** en
   [`docs/marca/argentum/`](../marca/argentum/README.md). Se trabaja contra la
   copia: tiene historial, se puede comparar y la leen todos los agentes. Cuando
   el artifact cambia, se reemplaza la copia entera y el diff dice qué cambió.
3. **Dentro del sistema mandan `README.md` y `tokens.json`.** El `tokens.css`
   del artifact está atrasado (otro modo oscuro, otro color de Litio y radio de
   6px en vez de 4px), y por eso no se copió.
4. **Los documentos v1 y v2 de `docs/marca/` quedan como historia.** Ninguna
   pantalla nueva se construye con ellos.

### Qué cambia respecto de lo anterior

| Tema | Antes (0008, 0015, 0028) | Ahora |
| ---- | ------------------------ | ----- |
| Concepto | Museístico e institucional | Buenos Aires 1880–1930, Belle Époque y Art Déco. «Nunca una página de gobierno, nunca infantil» |
| Azul | Rampa de celestes y cinta bandera | Un solo azul: `azul` como relleno, `azul-texto` como trazo |
| Dorado | Gradiente metálico con brillo animado | `oro` plano para ornamento y `oro-texto` para leer. Sin degradados ni brillo |
| Salas | Una paleta por tipo | Todas en azul: la sala se reconoce por ícono y nombre |
| Verde y rojo | Fondos, bordes y textos | Solo en íconos y en los rombos del progreso |
| Tipografía | Cormorant Garamond y Lora | Cormorant Garamond (títulos), Montserrat (interfaz) y Literata (lectura) |
| Botón primario | Contorno dorado | Relleno `azul`, filete interior y mayúsculas espaciadas |
| Retrato | Plate o medallón | Ventana de doble marco |
| Modo oscuro | Fuera de alcance | Parte del sistema, con los mismos tokens |
| Íconos | Tabler | Phosphor |
| Ligas | Cuatro | Cinco: Hierro, Cobre, Plata, Oro y Litio |

### Cómo se aplica en este proyecto

El sistema se escribió fuera del repositorio. En estos puntos el proyecto ya
tenía una regla, y queda resuelto así:

- **Vocabulario.** Los nombres del código y de los tickets son los de
  `CONTEXT.md`. La `Ficha` del sistema es la **lámina** y el ítem del listado de
  una sala, no la página de una entidad. La `Flashcard` es la **tarjeta**.
  «Categoría» es el **tipo**, y su agrupamiento es la **sala**.
- **Voz.** Las reglas de texto del sistema rigen la **interfaz**: botones,
  avisos, ayudas y errores. La prosa de las fichas sigue en el ADR 0012 y la
  skill `voz-narrativa`.
- **Alcance.** Que el sistema traiga un componente no lo agrega al producto.
  Temporizador, puntos, ligas, logros y panel siguen fuera del MVP (ADR 0031).
- **Íconos.** Se usa Phosphor, copiado como **SVG inline** con su atribución
  (licencia MIT). No se instala el paquete: el propio sistema lo deja «a
  confirmar», y el ADR 0003 no suma dependencias sin una razón presente.
- **Fuentes.** Se cargan con `next/font/google`, nunca con el `@import` de
  `bundle.css`: así no hay una petición a un tercero desde el navegador del
  lector.
- **Código.** `bundle.css` y las guías de cada componente son la
  **especificación**. Los componentes se escriben en React con Tailwind; no se
  importa el bundle.

### Correcciones de accesibilidad

El piso sigue siendo WCAG AA, medido: 4.5:1 para texto y 3:1 para bordes de
controles e íconos. El producto se usa en pantallas baratas, con brillo bajo y a
veces al sol, y esa razón del ADR 0008 no cambia. Los valores del sistema lo cumplen salvo en lo que sigue, y
en estos puntos gana este ADR:

| Caso | Medido | Regla |
| ---- | -----: | ----- |
| `tinta-suave` sobre `azul-tenue`, modo oscuro | 4.12 | Sobre `azul-tenue` el texto va en `tinta` o `azul-texto` |
| `linea-fuerte` sobre `azul-tenue`, modo oscuro | 2.82 | El borde de un control sobre `azul-tenue` va en `azul-texto` |
| Número de la `Ficha`, a 10px | — | El texto más chico es de 11px, el de `rotulo` |
| Cruz de cerrar, de 28×28px | — | El área táctil es de 44×44px; el dibujo puede ser menor |

## Contexto

La identidad vigente estaba repartida en dos documentos y tres ADR que se
corregían entre sí. Ninguna fuente única decía cómo se ve un componente, y las
pantallas del MVP que faltan (tarjetas, quiz y ficha) iban a construirse sobre
esa base.

## Problema

Hay que fijar qué documento manda, qué pasa con las reglas anteriores y en qué
orden se migra un código que hoy usa los tokens viejos en todas sus pantallas.

## Alternativas consideradas

- **A. Adoptar el sistema entero y supersedir los tres ADR.**
- **B. Una v3 parcial**, que corrija solo colores y tipografía.
- **C. Instalar el bundle del artifact** como librería de componentes.

## Trade-offs

| Alternativa | A favor | En contra | Costo de revertir |
| ----------- | ------- | --------- | ----------------- |
| A | Una sola fuente, con componentes especificados y modo oscuro | Hay que migrar todas las pantallas | Medio: tokens y pantallas; no toca datos |
| B | Menos cambio inmediato | Suma una cuarta capa a las tres que ya se contradecían | Bajo |
| C | Los componentes ya están hechos | Es un script global para React 18, sin tipos estrictos ni componentes de servidor, con valores que este ADR corrige | Alto: ata las pantallas a código que no es nuestro |

## Decisión elegida

La **A**, con la migración en este orden:

1. **Base:** tokens de los dos modos, las tres fuentes y los tokens viejos
   todavía presentes, para que ninguna pantalla se rompa.
2. **Pantallas:** cada una migra en el ticket que ya la toca. Una pantalla nueva
   nace con el sistema nuevo.
3. **Cierre:** se borran los tokens viejos y se activa el modo oscuro. Antes no:
   una pantalla a medio migrar en modo oscuro se vería rota.

## Motivo

El CTO decide la identidad y eligió este sistema completo. Migrar antes de
construir lo que falta del MVP evita diseñar dos veces las mismas pantallas.

## Consecuencias

**Positivas**

- Una sola fuente, con componentes, estados y contrastes definidos.
- Se retiran el brillo animado, los gradientes y seis paletas por tipo.

**Negativas y deuda técnica aceptada**

- Hasta el cierre de la migración conviven dos juegos de tokens. La tabla de
  equivalencias está en la skill `identidad-argentum`.
- Se cargan tres familias tipográficas en vez de dos.
- La copia del repositorio puede atrasarse respecto del artifact. La skill
  anota la versión copiada.
- Los umbrales de puntos de las cinco ligas quedan sin definir hasta la etapa
  de progreso; los del sistema son provisorios.
- La barra de navegación, el pie, el avatar y las tablas de administración no
  están especificados. Los resuelve el `brand-specialist` con los tokens y las
  pantallas de ejemplo.

## Revisar si

- El CTO publica otra versión del sistema que cambia una de estas reglas.
- La aplicación usa más de veinte íconos distintos: ahí se evalúa instalar
  `@phosphor-icons/react`.
