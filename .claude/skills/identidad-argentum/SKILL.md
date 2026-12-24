---
name: identidad-argentum
description: Los tokens y las reglas vigentes de la identidad visual Argentum (ADR 0032) — color en modo claro y oscuro, tipografía, ornamento, componentes, íconos, contraste medido y la equivalencia con los tokens viejos que todavía hay en el código. Usala al escribir o revisar código de interfaz, para no tener que convocar al brand-specialist por un dato.
argument-hint: <archivo-o-token>
allowed-tools: Read Glob Grep
---

# Identidad Argentum — tokens y reglas vigentes

Esto es para consultar: los valores ya están decididos y medidos. Dueño:
`brand-specialist`.

**Precedencia.** ADR
[0032](../../../docs/adr/0032-el-sistema-de-diseno-argentum-es-la-fuente.md) →
copia del sistema en
[`docs/marca/argentum/`](../../../docs/marca/argentum/README.md) → esta skill. Si
esta skill no coincide con las dos primeras, se corrige la skill. Los documentos
v1 y v2 de `docs/marca/` están superados.

**El código todavía no migró.** `src/app/globals.css` conserva los tokens
viejos. Antes de tocar una pantalla leé la §7.

---

## 1. Color

| Token | Claro | Oscuro | Para qué |
| --- | --- | --- | --- |
| `crema` | `#FBF7F0` | `#08101D` | Fondo de página. Nunca blanco puro |
| `papel` | `#FFFDF8` | `#283D5A` | Tarjetas, diálogos, campos |
| `crema-honda` | `#F3EADB` | `#0F1A2C` | Bandas alternas, pie, ventana de la lámina |
| `linea` | `#E3D6BF` | `#405A7A` | Separadores finos. Solo ornamento |
| `linea-fuerte` | `#8C7B58` | `#8AA3BF` | Borde de campos y controles |
| `tinta` | `#1B2633` | `#F4ECDC` | Texto principal |
| `tinta-suave` | `#5A6270` | `#B9C3CF` | Texto secundario y ayudas |
| `azul` | `#0A3D66` | `#215A92` | **Relleno**: botón primario, dorso de la tarjeta |
| `on-azul` | `#FBF7F0` | `#FBF7F0` | Texto y ornamento sobre `azul` |
| `azul-texto` | `#0A3D66` | `#A3D2F2` | **Trazo**: enlaces, bordes, íconos, foco, todas las salas |
| `azul-tenue` | `#E6EDF3` | `#36587F` | Hover del botón secundario, medalla |
| `oro` | `#E3BE5C` | `#F0D283` | Ornamento. **Nunca para leer**, salvo en el dorso de la tarjeta |
| `oro-texto` | `#86651A` | `#ECCA70` | Dorado que se lee: romanos, rótulos, cifras |
| `on-oro` | `#1B2633` | `#1B2633` | Texto sobre `oro` |
| `laurel` | `#2F6B45` | `#8FD0A8` | Correcto. **Solo íconos** |
| `vino` | `#A8322D` | `#F4978C` | Error. **Solo íconos** |

- **Ligas**, solo dentro del escudo: `liga-hierro` `#4A4540`/`#746C63`,
  `liga-cobre` `#9A5A2B`, `liga-plata` `#5F6B77`, `oro`, `liga-litio`
  `#2A5A9E`/`#3367AD`. Fuera del MVP (ADR 0031).
- **Tinte.** El único fondo teñido es `azul-texto` al 7% (13% en hover), con
  `color-mix`. Lo llevan filtros, etiquetas y opciones del quiz.
- **Sombra.** Una sola, `sombra-carta`: `0 6px 10px rgba(10,61,102,.18)` en
  claro y `0 6px 12px rgba(0,0,0,.55)` en oscuro. Para láminas, tarjetas y
  avisos.

## 2. Tipografía

| Familia | Clase | Pesos | Para qué |
| --- | --- | --- | --- |
| Cormorant Garamond | `font-display` | 600, y 500 itálica | Títulos, citas y cifras |
| Montserrat | `font-ui` | 500, 600, 700 | Controles, navegación, rótulos |
| Literata | `font-lectura` | 400, 600 | Todo texto de más de dos líneas |

Se cargan con `next/font/google`. Nunca con `@import`.

| Estilo | Tamaño/línea y peso | Dónde |
| --- | --- | --- |
| `titulo-xl` | 56/60, 600, −0.01em | Héroe y portada. **Uno por pantalla** |
| `titulo-l` | 40/46, 600 | Título de la ficha de una entidad |
| `titulo-m` | 28/34, 600 | Respuesta de la tarjeta, título de diálogo |
| `titulo-s` | 22/24, 600 | Nombre en la lámina |
| `cita` | 22/30, 500 itálica | Pregunta de la tarjeta, citas |
| `cifra` | 44/48, 600 | Aciertos y cifras destacadas |
| `seccion` | 20/28, 600 | Enunciado del quiz, título de grupo |
| `rotulo` | 11/16, 700, 0.2em, mayúsculas | Sobretítulos, pistas, «✓ Correcta» |
| `boton` | 12/20, 600, 0.16em, mayúsculas | Todos los botones |
| `opcion` | 16/24, 600 | Opciones del quiz |
| `ui` · `ui-s` | 14/20 · 12/16, 500 | Navegación y controles · ayudas |
| `cuerpo` · `cuerpo-s` | 17/28 · 13/18, 400 | Lecturas · bajadas breves |

- **La clase es `text-` más el nombre:** `text-titulo-xl`, `text-rotulo`,
  `text-cuerpo`. Ya trae familia, peso, itálica y mayúsculas; no fija el color.
- En celular, el título de portada baja un escalón:
  `text-titulo-l md:text-titulo-xl`.
- Ningún texto baja de **11px**.
- La medida de lectura es de 60 a 70 caracteres.
- Las mayúsculas las aplica el estilo. El texto se escribe «Empezar el juego».

## 3. Espacio, forma y movimiento

- **Espacio.** `espacio-1/2/3/4/6/8/12/16` son 4, 8, 12, 16, 24, 32, 48 y 64px:
  la escala numérica de Tailwind (`p-4`, `gap-6`). No se declara otra.
- **Radios.** `radio-0` (láminas, ventanas), `radio-suave` 4px (todo lo que se
  toca; 2px en filetes interiores) y `radio-pleno` (círculos y píldoras).
- **Corte.** Una sola columna por debajo de 520px en la grilla del quiz.
- **Movimiento.** 150ms en hover; 600ms en el giro de la tarjeta, que se
  desactiva con `prefers-reduced-motion`.
- **Hover.** Cambia el fondo un paso; nunca el tamaño.

## 4. Ornamento

- **Filete doble**: dos líneas finas con un rombo o un sol al centro. **Máximo
  dos por pantalla.**
- **Doble línea `oro`** bajo la navegación y sobre el pie.
- **Esquineros** finos de `oro`, con un rombo, solo en el héroe.
- **Encabezado numerado**: romano en `oro-texto`, título en Cormorant y doble
  regla («I · Explorá por sala»). El romano es decorativo: `aria-hidden`.
- **Sol escalonado**: el único motivo ilustrativo. No es un ícono ni el logo.
- **Marco interior**: a 4px en los botones; a 6 y 10px en la tarjeta.
- **Isotipo «Ag»**: solo favicon e ícono de app, nunca en la navegación.
- Sin degradados y sin brillos animados.

## 5. Componentes

La guía de cada uno está en `docs/marca/argentum/components/<Nombre>/README.md` y
sus medidas en `components/bundle.css`. Son **especificación**: se escriben en
React y Tailwind, no se importan. **Leé la guía antes de construir uno.**

| En el sistema | En este proyecto (`CONTEXT.md`) |
| --- | --- |
| `Ficha` | La **lámina** y el ítem del listado de una sala. No es la ficha, que es la página de una entidad |
| `Flashcard` | La **tarjeta**. En el MVP es de verdadero o falso, con el dato correcto en el dorso (ADR 0031) |
| `Filtro`, `Etiqueta` | El filtro y la etiqueta de una **sala** |
| `OpcionQuiz`, `GrillaQuiz`, `Progreso` | Las opciones y el avance de una **partida** |
| `Boton`, `Campo`, `Casilla`, `Interruptor`, `Pestanas`, `Alerta`, `Aviso`, `Modal`, `EstadoVacio`, `Rotulo`, `Filete`, `Sol` | Igual |
| `Temporizador`, `EscudoLiga` | Fuera del MVP |
| `EstadoContenido` | Llega con `moderacion` |

**La barra** no viene en el sistema; su forma quedó definida en #125 y vive en
`src/app/header.tsx` y `nav-principal.tsx`. Logotipo en `titulo-m` y destinos en
`ui`, sobre `crema`, con una doble línea `oro` debajo. El destino actual va
subrayado en `azul-texto`, además del color. En celular son dos renglones, con
todos los destinos a la vista. Es el modelo para el pie (#276).

- **Botón primario**: relleno `azul`, letra `on-azul`. Uno solo por pantalla.
- **Borrar o deshacer algo sin vuelta**: relleno `tinta`, letra `crema`.
- **Error de un campo**: borde de 2px y mensaje en `tinta`; la cruz en `vino`.

## 6. Reglas de uso

1. **La sala se reconoce por su ícono y su nombre**, nunca por un color propio.
2. `laurel` y `vino` no pintan bordes, fondos ni textos. Única excepción: los
   rombos del progreso de una partida.
3. El color nunca es el único portador de significado: acierto y error llevan
   además ícono y palabra.
4. `oro` no va sobre `azul`, salvo en el dorso de la tarjeta.
5. **Foco**: anillo sólido de 2px en `azul-texto`, separado 3px. Dentro de una
   superficie `azul` no se ve: ahí va en `on-azul`.
6. **Objetivo táctil** de 44×44px como mínimo. La cruz de cerrar del sistema
   dibuja 28px: su área se amplía.
7. **Íconos**: Phosphor, copiados como SVG inline con su atribución (MIT), con
   `currentColor`. `regular` siempre; `fill` solo para el estado activo y el
   ícono de sala en el quiz y la tarjeta. No se instala el paquete (ADR 0032).
   Medidas: 16 en etiquetas, 20 junto a texto, 24 en navegación, 32 en estados
   vacíos.
8. **Salas**: Próceres `Medal`, Monumentos `Bank`, Naturaleza `Mountains`,
   Comidas `ForkKnife`, Fechas `CalendarDot`, Animales `PawPrint`. El sistema
   dice «Paisajes» donde el proyecto dice **Naturaleza**: rige el nombre del
   proyecto (`decisiones-pendientes.md` §13).
9. **Texto de interfaz**: voseo, oraciones cortas, mayúscula de oración, sin
   emojis. Un error dice qué pasó y qué hacer, y al errar una respuesta se anima
   sin castigar. La prosa de las fichas la rige `voz-narrativa`, no esta skill.
10. **Dos modos, los mismos tokens**: nunca un hex suelto en una pantalla. Todo
    par de color se comprueba en claro y en oscuro.

### Contraste medido (claro / oscuro)

Piso: 4.5:1 en texto, 3:1 en bordes de controles e íconos.

| Primer plano | sobre `crema` | sobre `papel` | sobre `crema-honda` | sobre `azul-tenue` |
| --- | --- | --- | --- | --- |
| `tinta` | 14.34 / 16.22 | 15.06 / 9.38 | 12.83 / 14.84 | 12.96 / 6.25 |
| `tinta-suave` | 5.76 / 10.68 | 6.05 / 6.18 | 5.15 / 9.77 | 5.20 / **4.12: no usar** |
| `azul-texto` | 10.50 / 11.85 | 11.03 / 6.85 | 9.40 / 10.84 | 9.49 / 4.57 |
| `oro-texto` | 5.06 / 12.02 | 5.31 / 6.95 | 4.53 / 11.00 | 4.57 / 4.63 |
| `laurel` (ícono) | 5.94 / 10.67 | 6.24 / 6.17 | 5.32 / 9.76 | 5.37 / 4.11 |
| `vino` (ícono) | 6.22 / 8.76 | 6.54 / 5.07 | 5.57 / 8.01 | 5.63 / 3.38 |
| `linea-fuerte` (borde) | 3.86 / 7.32 | 4.06 / 4.24 | 3.46 / 6.70 | 3.49 / **2.82: no usar** |

| Otros pares | Claro / oscuro |
| --- | --- |
| `on-azul` sobre `azul` | 10.50 / 6.68 |
| `oro` sobre `azul` (dorso de la tarjeta) | 6.30 / 4.84 |
| `azul-texto` sobre su tinte al 7%, en `crema` · `papel` | 9.30 / 10.45 · 9.79 / 5.88 |
| `azul-texto` sobre su tinte al 13%, en `crema` · `papel` | 8.36 / 9.16 · 8.74 / 5.14 |
| `crema` sobre `tinta` (botón de peligro) | 14.34 / 16.22 |
| `on-oro` sobre `oro` | 8.59 / 10.39 |
| `oro` sobre `crema` | **1.67** / 12.93: ornamento, nunca texto |

## 7. Migración

Se borra esta sección cuando se cierre la migración (ADR 0032).

- Una pantalla **nueva o rehecha** usa solo los tokens de la §1 y la §2. Si
  todavía no están en `globals.css`, falta el ticket de base: se frena y se
  avisa, no se escriben hex a mano.
- Una pantalla **sin migrar** sigue con los suyos. Una corrección chica no la
  migra a medias: una pantalla está entera en un sistema o en el otro.
- El **modo oscuro no se activa** hasta que migren todas las pantallas.
- Los colores en `globals.css` llevan el prefijo de Tailwind:
  `azul-texto` → `--color-azul-texto` → `text-azul-texto`.
- El foco es una sola clase, `anillo-foco`, que ya trae `:focus-visible`. Si el
  anillo cae sobre un fondo `azul`, se suma `focus-visible:outline-on-azul`.
- La forma, igual: `rounded-radio-suave` y `shadow-sombra-carta`. En la lámina,
  que tiene el borde dentado, `drop-shadow-sombra-carta`.
- Literata se carga sin precarga mientras nadie la usa. El primer ticket que la
  lleve a una pantalla le quita `preload: false` en `layout.tsx`.
- El modo oscuro está declarado en `[data-theme="dark"]`, y el atributo va en
  `<html>`. Lo pone solo el ticket de cierre. **No uses `dark:`** en una pantalla:
  en Tailwind sigue al sistema operativo, no a ese atributo.

| Token viejo | Token nuevo |
| --- | --- |
| `blanco` | `papel` |
| `celeste-50` | `azul-tenue`, o el tinte al 7% |
| `celeste-150`, `celeste-400`, `celeste-600`, `celeste-cinta` | Sin equivalente: se retiran con la cinta y la franja |
| `celeste-700`, `celeste-900` como fondo | `azul` |
| `celeste-text` | `azul-texto` |
| `accent`, `accent-300/400/600`, `dorado-filete`, `dorado-borde` | `oro` |
| `accent-700/800`, `dorado-text`, `*-dorado-provisorio` | `oro-texto` |
| `dorado-bg` | `crema-honda` |
| `arena-borde`, `arena-borde-suave`, `borde-default` | `linea` |
| `borde-strong` | `linea-fuerte` |
| `texto-titulo`, `texto-cuerpo` | `tinta` |
| `texto-secundario`, `texto-terciario` | `tinta-suave` |
| `texto-sobre-celeste` | `on-azul` |
| `cat-*` (los tres de cada tipo) | `azul-texto` y su tinte al 7% |
| `ok`, `error`, `alerta` | `laurel`, `vino` y `oro-texto` en el ícono; texto en `tinta` |
| `ok-bg`, `error-bg`, `alerta-bg` | `papel` |
| `laurel-*` | Sin equivalente: `laurel` es solo para lo correcto |
| `acento-repaso-*` | `azul-texto` |
| `tarjetas-carta-provisorio` | `papel` |
| `foco` · `foco-invertido` | `azul-texto` · `on-azul` |
| `.au`, `.au-dark`, `.shiny`, `.filete-dorado` | Se retiran: `oro` plano u `oro-texto` |
| `font-titulo` | `font-display`, en 600 (antes 400) |
| `font-cuerpo` | `font-ui` en controles, `font-lectura` en textos |
| `rounded-sm/md/lg/xl` | `radio-suave`, o `radio-0` en láminas |
| `shadow-sombra-*` | `sombra-carta`, o ninguna |
| `p-xs … p-2xl` | La escala numérica: `p-1`, `p-2`, `p-3`, `p-4`, `p-6`, `p-8` |

## 8. Cuándo convocar al `brand-specialist`

- Un token nuevo, o un par de color que no está medido acá.
- Un componente que el sistema no trae: pie, avatar y tablas de
  administración están sin especificar.
- Una diferencia entre esta skill, la copia y un ADR.
