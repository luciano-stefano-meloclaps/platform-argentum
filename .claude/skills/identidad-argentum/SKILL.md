---
name: identidad-argentum
description: Los tokens y las reglas vigentes de la identidad visual Argentum (ADR 0033, «La Biblia») — color en modo claro y oscuro, tipografía, filetes y adornos, capítulos, componentes, íconos, contraste medido y la equivalencia con los tokens viejos que todavía hay en el código. Usala al escribir o revisar código de interfaz, para no tener que convocar al brand-specialist por un dato.
argument-hint: <archivo-o-token>
allowed-tools: Read Glob Grep
---

# Identidad Argentum — tokens y reglas vigentes

Esto es para consultar: los valores ya están decididos y medidos. Dueño:
`brand-specialist`.

**Precedencia.** ADR
[0033](../../../docs/adr/0033-la-biblia-es-el-sistema-de-diseno.md) → copia del
sistema en
[`docs/marca/system-argentum/`](../../../docs/marca/system-argentum/) → esta
skill. Dentro de la copia, los valores son los de `argentum-tema.css`, la guía es
`biblia.html` y las piezas armadas, `componentes.html`.

**Las pantallas del CTO se copian**, aspecto y composición. Son privadas: quien
toma un ticket de pantalla se las pide a la sesión principal.

**`docs/marca/argentum/` y los documentos v1 y v2 están superados.** El código
todavía no migró: antes de tocar una pantalla leé la §8.

---

## 1. Los nombres

Cada variable del sistema conserva su nombre en Tailwind, **con el prefijo
`ar-`**: `--ar-oro-700` es `text-ar-oro-700`. El prefijo no es decorativo: los
tokens viejos usan `crema`, `celeste-700` y `laurel` con otros valores.

| En el sistema | Clase |
| --- | --- |
| `--ar-<color>` | `bg-ar-…`, `text-ar-…`, `border-ar-…` |
| `--ar-fuente-titulo/texto/rotulo` | `font-ar-titulo`, `font-ar-texto`, `font-ar-rotulo` |
| `--ar-fs-*` | `text-ar-s`, `text-ar-m` … `text-ar-display`, `text-ar-capitulo`, `text-ar-lamina` |
| `--ar-radio-s/·/marco/pill` | `rounded-ar-s`, `rounded-ar`, `rounded-ar-marco`, `rounded-ar-pill` |
| `--ar-sombra`, `--ar-sombra-modal` | `shadow-ar`, `shadow-ar-modal` |
| `--ar-esp-1` a `-8` | La escala numérica: `1 2 3 4 6 8 12 18` (4 a 72px) |
| `--ar-btn-s/m/l` | `h-11`, `h-12`, `h-14` (44, 48 y 56px) |
| `--ar-tracking`, `--ar-lh-*` | `tracking-ar`, `leading-ar-display`, `-titulo`, `-texto`, `-lectura` |

Cada `text-ar-*` ya trae su interlineado: 1 en `lamina`, `display` y `capitulo`,
1.15 de `2xl` a `4xl` y 1.5 de `s` a `xl`. La lectura larga suma
`leading-ar-lectura`.

## 2. Color

| Token | Claro | Oscuro | Para qué |
| --- | --- | --- | --- |
| `fondo` | `#F7F6F2` | `#141516` | Página y opciones de respuesta |
| `superficie` | `#FDFDFB` | `#232427` | Modales, formularios y marcos |
| `tarjeta` | `#EFEEE9` | `#232427` | Fichas del listado, tarjetas, portadas y pie |
| `noche` | `#1A1816` | `#1B1C1E` | Siempre oscura: dorso de la tarjeta, avisos, retratos |
| `texto` | `#201F1D` | `#ECE4D4` | Texto principal |
| `texto-suave` | `#5F6266` | `#A9ACB0` | Bajadas, ayudas y botón neutro |
| `crema` | `#FDFAF3` | igual | Texto sobre `noche` |
| `sobre-color` | `#FDFAF3` | `#1B1C1E` | Texto y filete sobre un relleno pleno |
| `linea` | `#D6D1C6` | `#3F4246` | Divisores y bordes neutros |
| `velo` | `rgba(0,0,0,.6)` | igual | Detrás de los modales |
| `oro` | `#B68235` | igual | **Trazos**: marcos, sol, barras de avance |
| `oro-700` | `#7D5411` | `#D9AD6A` | **Texto** en oro, enlaces y todo hover |
| `celeste` | `#5B93C4` | `#7FB0DC` | **Trazos**: filetes, cinta, escarapela |
| `celeste-700` | `#2F628F` | `#AACDEC` | **Texto**: rótulos de sección |
| `marino` | `#0F3A64` | `#9FC0DE` | Botón primario y secundario. Capítulo Próceres |
| `vino` | `#7A3B3F` | `#D9969A` | Capítulo Historia |
| `violeta` | `#6B4F8F` | `#B8A1DA` | Capítulo Arquitectura |
| `laurel` | `#3F6B4B` | `#86B893` | Capítulo Cultura, y aciertos |
| `punzo` | `#A8342B` | `#E88C83` | Errores |
| `cobre` | `#8A4B22` | `#DBA27C` | «En repaso» |

- **Tintes.** Cada color tiene el suyo, terminado en `-100`: el 14% del color
  sobre `superficie`. Se calcula solo. Va con borde y texto de su misma familia.
  `plata-100` sale de `texto-suave`.
- **Filetes.** `filete-oro` (oro al 50%), `filete-oro-tenue` (20%, el sol de
  fondo), `filete-celeste` (45%) y `filete-propio` (el color del texto al 35%: el
  segundo borde de cualquier botón).
- **Oro y azul no se pisan.** El oro no va como texto ni relleno sobre celeste o
  azul. Conviven solo como líneas, una al lado de la otra.
- **Sin degradados.** La profundidad la dan los filetes y las tres superficies.

### Capítulos

| Capítulo | Trazo e ícono | Texto | Ícono de Phosphor |
| --- | --- | --- | --- |
| I · Historia | `vino` | `vino` | `scroll` |
| II · Geografía | `celeste-700`; el rombo, `celeste` | `celeste-700` | `mountains` |
| III · Arquitectura | `violeta` | `violeta` | `buildings` |
| IV · Cultura | `laurel` | `laurel` | `music-notes` |
| V · Próceres | `marino` | `marino` | `feather` |

Color e ícono son fijos en todas las pantallas, y el nombre va siempre escrito:
el color nunca es lo único que distingue. El dato vive en `src/app/capitulos.ts`,
y qué hace cada pantalla con un capítulo vacío lo dice el ADR 0034.

## 3. Tipografía

| Familia | Clase | Pesos | Oficio |
| --- | --- | --- | --- |
| Cormorant Garamond | `font-ar-titulo` | 400 y 600, itálica 400 | Títulos, preguntas, cifras y citas. Desde 22px |
| Lora | `font-ar-texto` | 400 y 600, itálica 400 | Lectura, bajadas y formularios. De 12 a 22px |
| Montserrat | `font-ar-rotulo` | 600 | Botones, rótulos, etiquetas y navegación. Siempre en mayúsculas espaciadas, nunca en párrafos |

| Tamaño | Medida | Dónde |
| --- | --- | --- |
| `capitulo` | 56 a 96px | Portada, romano y nombre de capítulo |
| `display` | 44 a 80px | Título de pantalla |
| `4xl` · `3xl` | 44 · 34px | Título de sección y cifras · subsección y pregunta del quiz |
| `2xl` | 28px | Nombre en la ficha del listado, logotipo |
| `xl` | 22px | Bajada, en itálica |
| `l` | 18px | Lectura larga |
| `m` | 15px | Interfaz, botones medianos y grandes |
| `s` | 12px | Rótulos, etiquetas y notas |

- **No hay tamaños intermedios**, y ningún texto baja de 12px.
- **Peso.** Cuanto más grande el título, más liviano: 400 en títulos.
- **Interlineado.** 1 en portadas, 1.15 en títulos, 1.5 en interfaz y 1.7 en
  lectura larga.
- **Mayúsculas** con 0.16em de espaciado. Las aplica el estilo: el texto se
  escribe «Ver más».
- **Itálica** para bajadas, citas y notas; nunca para enfatizar un botón.
- **Números** alineados arriba (`lining-nums`); miles con punto: 1.280.
- La lectura larga va en un contenedor de `max-w-[68ch]`, unos 75 caracteres por
  renglón. Desde `md` va justificada, con separación silábica; en celular, a la
  izquierda.
- Se cargan con `next/font/google`, nunca con el `@import` de
  `argentum-tema.css`.

## 4. Espacio, forma y movimiento

- **Ancho máximo.** 1280px en catálogo e inicio; 1180px en ficha y acceso.
- **Aire.** 24px de borde de página, 32px entre tarjetas, 48px entre bloques y
  72px entre secciones.
- **Radios.** 2px en etiquetas y barras, 4px en botones y tarjetas, 8px en
  portadas, paneles y pie. La cápsula, solo en estados.
- **Hover.** El primario pasa a relleno `oro-700`. El resto, y lo elegido: fondo
  `oro-100`, texto y borde `oro-700`. Los botones suben 1px; las tarjetas, 4px, y
  ganan `sombra`.
- **Movimiento.** 0,2s en todo, siempre con `motion-safe`.
- **Deshabilitado.** 45% de opacidad y sin hover.

## 5. Filetes y adornos

**El doble filete es la firma**: un borde de 1px y un segundo filete 5px hacia
adentro, con `outline` y `outline-offset` negativo. En la tarjeta, `oro` y
`filete-oro`. En un botón, su color y `filete-propio`.

| Adorno | Dónde |
| --- | --- |
| **Marco de portada**: oro afuera, celeste adentro | Cabecera, acceso y pie |
| **Sol de Mayo** | Portadas: pleno en oro, o tenue de fondo, apoyado abajo |
| **Escarapela** | Símbolo de la marca, a la izquierda del nombre. 28px en la barra |
| **Filete con rombo** | Separa secciones. Uno por corte, nunca dos seguidos |
| **Filete con sol** | Abre un bloque importante. Uno por pantalla |
| **Cinta** celeste y blanca | Solo en el pie |
| **Raya de rótulo** | Abre el rótulo de cada sección, en su color |
| **Rombo** | Viñeta, en el color del capítulo |

Son ornamento: `aria-hidden`.

**Ya están hechos.** Como clases, en `src/app/globals.css`: `ar-doble-filete`,
`ar-filete`, `ar-raya`, `ar-rombo`, `ar-marco`, `ar-escarapela`, `ar-sol` y
`ar-sol-chico` (para menos de 120px). El color se cambia con `text-ar-…`; en una
tarjeta, el doble filete suma `border-ar-oro outline-ar-filete-oro`. Como
componentes, en `src/app/adornos.tsx`: `FileteConRombo`, `FileteConSol` y `Cinta`.

### La barra y la portada

- La pantalla migrada va en un contenedor `ar-pantalla`, con su ancho máximo y
  `p-6`. La barra la pone cada pantalla, no el `layout`.
- **Con portada** (Inicio y Catálogo): `<Portada seccion="…" fondo={sol}>` con el
  título adentro, y después `<main>` sin `id`.
- **Sin portada** (Ficha, juegos y acceso): `<header><Barra … /></header>` y
  `<main id="contenido">`.
- **En celular**, extensión nuestra: la barra va en dos renglones, con «vista
  previa» debajo de la palabra; la portada y el contenido, a 12px del borde, y el
  marco, a 8px. El sol de fondo mide 240px, contra 380 en escritorio, y el texto
  termina antes para no taparlo.
- `Header` es la barra de las pantallas sin migrar. No la uses en una nueva.

## 6. Componentes

Su aspecto está en `componentes.html`. Son **especificación**: se escriben en
React y Tailwind, no se importan.

| En el sistema | En este proyecto (`CONTEXT.md`) |
| --- | --- |
| Ficha o tarjeta de colección | La **lámina** y el ítem del listado. No es la ficha, que es la página de una entidad. Su resumen va entero, sin cortar |
| Flashcard | La **tarjeta**: frente en `tarjeta`, dorso en `noche` con rótulo en oro |
| Opciones del quiz | Parejas entre sí; el color aparece recién al responder |
| Ligas, racha, puntos, contrarreloj | Fuera del MVP (ADR 0031) |

**Los que ya existen**, para reusar y no volver a dibujar:

| Pieza | Dónde | Lo que hay que saber |
| --- | --- | --- |
| Lámina | `_componentes/lamina.tsx`, con sus datos en `lamina.datos.ts` | Triple marco cuadrado en el color del capítulo, con el retrato adentro de la última línea o el ícono a 80px. Un solo enlace, el nombre, que cubre todo. «Ver más» se dibuja con `aria-hidden` |
| Etiqueta de capítulo | `_componentes/etiqueta-de-capitulo.tsx` | El nombre del capítulo en su color y su tinte, con rombo. Sobre `noche` va en oro, con `sobreNoche` |
| Tarjeta | `tarjetas/tarjeta.tsx` | Frente en `tarjeta`, dorso en `noche`, con giro. La cara oculta lleva `inert`. Sin giro con `prefers-reduced-motion` |
| Estado vacío | `_componentes/estado-vacio.tsx` | Título, una línea en itálica y, si hay, una acción |
| Botones | `_componentes/botones.ts` | Son clases, porque a veces es `<button>` y a veces enlace. El primario, mediano de 48px o grande de 56, uno por pantalla; el secundario, para opciones parejas o junto a un primario mediano; el neutro grande lo acompaña, y delante del sol lleva fondo `bg-ar-tarjeta` |
| Ficha | `catalogo/[slug]/ficha.tsx` | Retrato en marco dorado de 4:5. El que no se puede recortar va entero sobre `ar-crema`. Sin retrato, el ícono del capítulo a 80px, y a 128 desde `lg`; en celular, en marco 3:2. La lectura va centrada mientras no tenga costado (#279) |
| Capítulo del inicio | `src/app/inicio.tsx` | Ícono en doble círculo de su color. Con fichas, el nombre es un enlace que cubre toda la columna; sin fichas es solo texto y dice «Todavía sin fichas» |
| Encabezado de capítulo | `catalogo/encabezado-de-capitulo.tsx` | Romano y nombre a `capitulo`, y el filete con rombo. En celular, el romano va arriba |
| Filtro | `catalogo/filtro.tsx` | El elegido cambia el rombo por una tilde, además del color |
| Buscador | `catalogo/buscador.tsx` | Una línea en `oro-700`. En pantalla táctil escribe a 18px: con menos de 16, iOS agranda la página |
| Íconos | `src/app/iconos.tsx` | Phosphor Light, por nombre. Uno nuevo se suma ahí |
| Capítulos | `src/app/capitulos.ts` | Número, nombre, ícono y clases de color |

Lo que use una segunda pantalla sube de `catalogo/` a `src/app/_componentes/`
(ADR 0016).

- **Láminas en grilla:** una columna en celular, dos desde 640px y tres desde
  1024px, con 48px entre columnas y 72px entre filas. En el inicio son cuatro
  desde 1280px, a 32px.
- **Una acción por pantalla:** un solo botón primario. El resto, secundarios,
  neutros, tonales o de texto.
- **Estados:** acierto `laurel`, error `punzo`, aviso `oro-700`, dato
  `celeste-700`. Siempre con ícono y palabra.
- **Modales:** doble filete del color de lo que pasa.

## 7. Reglas de uso

1. **El color nunca va solo:** lo acompañan un ícono o un texto.
2. **Oro y celeste base son para trazos.** Para leer, sus versiones `-700`.
3. **Foco:** la clase `anillo-foco`, y ninguna otra forma: 2px en `oro-700`,
   separado 3px. Sobre `noche` va en `oro`. Reemplaza al segundo filete, porque
   los dos usan `outline`.
4. **Objetivo táctil** de 44×44px como mínimo.
5. **Íconos:** Phosphor en peso **Light**, copiados como SVG inline con su
   atribución (MIT) y `currentColor`. No se instala el paquete. 18px en botones y
   listas, 22 en avisos, 28 en capítulos y 80 en la lámina. La versión rellena,
   solo para lo ya activado. Un botón con solo ícono lleva `aria-label`. Nunca
   emojis.
6. **Texto de interfaz:** voseo rioplatense, frases cortas, sin retos: «Casi: fue
   Julio A. Roca». La prosa de las fichas la rige `voz-narrativa`.
7. **Nunca un hex suelto en una pantalla.** Si falta un valor, se le pregunta al
   `brand-specialist`.

### Contraste medido (claro / oscuro)

Piso: 4.5:1 en texto, 3:1 en bordes de controles, íconos y foco.

| Primer plano | sobre `fondo` | sobre `superficie` | sobre `tarjeta` | sobre su tinte |
| --- | --- | --- | --- | --- |
| `texto` | 15.23 / 14.47 | 16.17 / 12.28 | 14.18 / 12.28 | — |
| `texto-suave` | 5.67 / 8.02 | 6.02 / 6.81 | 5.28 / 6.81 | 4.95 / 5.22 |
| `oro` | 3.12 / 5.43 | 3.31 / 4.61 | **2.90** / 4.61 | **2.87** / 3.80 |
| `oro-700` | 6.17 / 8.82 | 6.55 / 7.49 | 5.74 / 7.49 | 5.68 / 6.18 (`oro-100`) |
| `celeste` | 3.03 / 7.96 | 3.21 / 6.76 | **2.82** / 6.76 | **2.79** / 5.18 |
| `celeste-700` | 5.95 / 11.02 | 6.32 / 9.35 | 5.54 / 9.35 | — |
| `marino` | 10.73 / 9.64 | 11.39 / 8.18 | 9.99 / 8.18 | 8.88 / 6.06 |
| `vino` | 7.69 / 7.64 | 8.17 / 6.49 | 7.16 / 6.49 | 6.53 / 5.05 |
| `violeta` | 6.18 / 7.96 | 6.57 / 6.76 | 5.76 / 6.76 | 5.38 / 5.17 |
| `laurel` | 5.68 / 8.09 | 6.04 / 6.87 | 5.29 / 6.87 | 4.97 / 5.25 |
| `punzo` | 6.09 / 7.41 | 6.46 / 6.29 | 5.66 / 6.29 | 5.19 / 4.91 |
| `cobre` | 6.24 / 8.25 | 6.63 / 7.00 | 5.81 / 7.00 | 5.38 / 5.34 |
| `linea` | 1.41 / 1.81 | 1.49 / 1.54 | 1.31 / 1.54 | — |

`sobre-color` sobre `marino`: 11.13 / 8.99. Sobre `oro-700`: 6.40 / 8.23.

**Lo que está en negrita no sirve para nada que informe.** `oro` y `celeste` base
sobre `tarjeta` son solo ornamento; si el trazo o el ícono dice algo, va en su
`-700`.

**Donde la pantalla del CTO y esta tabla chocan, gana el ADR 0033:**

- El borde de un control —filtro, campo, opción del quiz— va en `texto-suave`.
  `linea` es solo divisor.
- Sección actual, filtro elegido y borde de campo que informan: `oro-700`.
- El texto de ejemplo de un campo, en `texto-suave`.
- Sobre `noche` solo van `crema`, `oro` y `celeste`. El borde de un botón ahí, en
  `crema`.
- La barra de avance lleva su cifra escrita al lado.
- Delante del sol de fondo va solo `texto` (11.73 en claro): `texto-suave` ahí baja
  a 4.37.

## 8. Migración

Se borra esta sección cuando se cierre la migración (#273).

- Una pantalla **nueva o rehecha** usa solo los tokens `ar-`. Una **sin migrar**
  sigue con los suyos: una pantalla está entera en un sistema o en el otro.
- **El modo oscuro no se activa** hasta que migren todas. Está declarado en
  `[data-tema="oscuro"]`, y el atributo va en `<html>`: lo pone solo el ticket de
  cierre. **No uses `dark:`**: en Tailwind sigue al sistema operativo.
- `text-titulo-*`, `text-rotulo`, `font-ui`, `font-lectura`, `azul`, `tinta`,
  `papel` y los demás tokens del ADR 0032 se retiran con la base nueva. Si
  encontrás uno, está viejo.

| Token viejo | Token nuevo |
| --- | --- |
| `crema`, `celeste-50` | `ar-fondo` |
| `blanco` | `ar-superficie`, o `ar-tarjeta` en una tarjeta |
| `celeste-700`, `celeste-900` como fondo | `ar-marino` |
| `celeste-text` | `ar-celeste-700` en rótulos, `ar-oro-700` en enlaces |
| `celeste-150/400/600`, `celeste-cinta` | `ar-celeste` |
| `accent*`, `dorado-filete`, `dorado-borde` | `ar-oro` |
| `accent-700/800`, `dorado-text`, `*-dorado-provisorio` | `ar-oro-700` |
| `dorado-bg` | `ar-oro-100` |
| `arena-borde*`, `borde-default`, `borde-strong` | `ar-linea` |
| `texto-titulo`, `texto-cuerpo` | `ar-texto` |
| `texto-secundario`, `texto-terciario` | `ar-texto-suave` |
| `texto-sobre-celeste` | `ar-sobre-color` |
| `cat-*` | El color del capítulo y su tinte |
| `ok*` · `error*` · `alerta*` | `ar-laurel` · `ar-punzo` · `ar-oro-700`, y sus tintes |
| `.au`, `.au-dark`, `.shiny`, `.filete-dorado` | Se retiran: `ar-oro` plano |
| `font-titulo` | `font-ar-titulo` |
| `font-cuerpo` | `font-ar-texto`, o `font-ar-rotulo` en botones y rótulos |

## 9. Cuándo convocar al `brand-specialist`

- Un valor o un par de color que no está acá.
- La versión para celular de una pantalla: el diseño no la trae.
- Una diferencia entre esta skill, la copia y un ADR.
