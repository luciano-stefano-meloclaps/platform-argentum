Argentum es una plataforma educativa sobre la Argentina para chicos y grandes. Su estética mira a la Buenos Aires de 1880–1930: la ciudad que recibió a millones de inmigrantes en su puerto, la Belle Époque de los palacios y los cafés, y el Art Déco del Kavanagh y el Barolo. Elegante como una revista de 1910, pero amable: nunca una página de gobierno, nunca infantil.

## Voz y contenido

- Hablá de vos, con voseo rioplatense: «Tocá para dar vuelta», «Jugá de nuevo», «¡Llegaste a la liga Plata!».
- Oraciones cortas y concretas. Un dato por frase: «Inaugurado en 1908, el Teatro Colón tiene una de las mejores acústicas del mundo.»
- Mayúsculas de oración en títulos («La Reina del Plata»). Las MAYÚSCULAS espaciadas son para el estilo `rotulo` y para todos los botones (el componente las aplica: escribí «Empezar el juego»).
- Sin emojis en la interfaz: los íconos son siempre de Phosphor (ver Iconografía).
- Fechas como en la escuela: «25 de Mayo de 1810», «9 de Julio». Números con punto de miles: «1.280 puntos».
- Al errar, animar sin castigar: «Casi: fue Julio A. Roca. ¡Sumalo al repaso!».

## Color

Pocos colores y bien repartidos: la página es crema, papel y tinta; el azul ordena; el dorado adorna.

- **Base**: `crema` de fondo, `papel` en tarjetas, `tinta` y `tinta-suave` para el texto, `linea` y `linea-fuerte` para bordes y filetes.
- **Un solo azul** (`azul`, `on-azul`, `azul-texto`, `azul-tenue`) para acciones y estructura: botón primario, foco, navegación, dorso de la flashcard, y también **todas las salas**. Filtros, etiquetas, fichas y opciones del quiz usan `azul-texto` en borde, ícono y letra; cada sala se reconoce por su ícono y su nombre, no por un color propio.
- **Verde y rojo, solo en íconos**: `laurel` para lo correcto (tilde, «Verificada») y `vino` para lo incorrecto o el error (cruz, «Rechazada», ícono de error, aro del temporizador en los últimos segundos). Nunca en bordes, fondos ni textos. Única excepción: los rombos del `Progreso` en pasos, que tienen tamaño de ícono.
- **Dorado** (`oro`, `oro-texto`): ornamento y logros, en líneas finas y detalles chicos (ver «Toques dorados»). `oro` no va sobre azul, salvo la respuesta del dorso de la flashcard.
- **Ligas**: `liga-hierro`, `liga-cobre`, `liga-plata`, `oro`, `liga-litio`, solo dentro de `EscudoLiga`.
- Fondos tenues: el azul al 7% (13% en hover); nada más se tiñe. Sin degradados.
- **Toques dorados** (para que la página no quede vacía, sin saturar): una doble línea `oro` bajo la barra de navegación y sobre el pie; esquineros finos de `oro` con un rombo en el héroe; el rótulo y el filete con sol del héroe en tono `oro`; los números romanos y la doble regla de cada sección («I · Explorá por sala»); el puntaje de la barra en Cormorant `oro-texto`, y el pie con filete dorado.
- Modo dark (Río de la Plata): azul acero sobre tinta azul. Todos los pares texto/fondo cumplen 4.5:1 en los dos temas.

## Tipografía

- `display` — Cormorant Garamond: títulos (`titulo-xl`, `titulo-l`, `titulo-m`), citas en cursiva (`cita`) y cifras (`cifra`). Es la voz Belle Époque.
- `ui` — Montserrat: controles, títulos de categoría (`seccion`) y rótulos Deco (`rotulo`). Nació de los carteles del barrio de Montserrat, en Buenos Aires.
- `lectura` — Literata: todo texto de más de dos líneas (`cuerpo`, `cuerpo-s`).
- Máximo un `titulo-xl` por pantalla. Medida de lectura: 60–70 caracteres.
- Web: las fuentes se cargan desde Google Fonts (lo hace `bundle.css`). React Native: `@expo-google-fonts/cormorant-garamond`, `@expo-google-fonts/literata` y `@expo-google-fonts/montserrat`, con los mismos pesos (500, 600, 600 cursiva 500; 400, 600; 500, 600, 700).
- Michelangelus (pendiente de los archivos y la licencia) reemplazaría a Cormorant solo en el logotipo y `titulo-xl/l/m/s`, con Cormorant como respaldo.

**Qué estilo va en cada lugar**

| Lugar | Estilo |
| --- | --- |
| Héroe y portada | `titulo-xl` |
| Vista de detalle de una entidad | `titulo-l` |
| Respuesta de la flashcard, título de diálogo | `titulo-m` |
| Contexto en el dorso de la flashcard | `cuerpo-s` |
| Nombre en la ficha | `titulo-s` |
| Pregunta de la flashcard, citas | `cita` |
| Puntajes del dashboard | `cifra` |
| Categoría y enunciado del quiz | `seccion` |
| Rótulos, pistas, «✓ Correcta» | `rotulo` |
| Botones | `boton` |
| Opciones del quiz | `opcion` |
| Navegación y controles | `ui` / `ui-s` |
| Lecturas / bajada de ficha | `cuerpo` / `cuerpo-s` |

## Ornamento Art Déco

El Deco de Argentum es geométrico y contenido: da carácter sin tapar el contenido.

- **Filete doble** (`Filete`): dos líneas finas con un rombo o un sol al centro. Entre bloques, no más de dos por pantalla.
- **Borde de estampilla**: cada entidad es una `Ficha` de colección, con borde dentado, número y ventana de doble marco.
- **Marco interior**: los botones llevan un filete fino a 4px del borde y la flashcard dos (a 6px y a 10px), todos con radio 2px. Las opciones del quiz no: van como filtros grandes.
- **Sol escalonado** (`Sol`): rayos alternos largos y cortos; cruza el amanecer Deco con el Sol de Mayo. Es el único motivo ilustrativo.
- **Filtro de sala**: chip con borde fino, ícono, nombre y cantidad en cajita; elegido con doble borde. Las etiquetas, los estados y las opciones del quiz comparten esa forma.
- **Encabezado numerado**: las secciones largas abren con un número romano en `oro-texto`, el título en Cormorant y una regla de `tinta` debajo («V · Filtros y categorías»).
- **Medalla**: el ícono de la categoría va dentro de un rombo Deco, en las opciones del quiz y en el anverso de la flashcard; sin ícono, la medalla lleva la letra.
- **Botones**: los dos comparten la forma de la marquesina: esquinas apenas redondeadas, MAYÚSCULAS espaciadas y un filete interior a 4px.
- **Escudo**: las ligas son escudos de hombros escalonados con un medio sol y rombos de nivel.
- Tres radios, nada más: `radio-0` (fichas, ventanas, portada), `radio-suave` 4px (todo lo que se toca: botones, flashcards, opciones del quiz y campos de texto) y `radio-pleno` (círculos).
- Una sola sombra, `sombra-carta`, para fichas (como `drop-shadow`, por el dentado) y flashcards. El resto se separa con filetes y bordes.

## Espacio y grilla

- Escala de 4px: `espacio-1` … `espacio-16`. Fichas de 216 × 300 px; grillas con gutter `espacio-4`; secciones separadas por `espacio-12`.
- Composiciones simétricas y centradas en portadas y logros (el eje del Deco); alineadas a la izquierda en listas y lecturas.

## Interacción y accesibilidad

- Foco: anillo sólido de 2px en `azul-texto` con 3px de separación, igual en todos los componentes.
- Estados: hover oscurece o aclara el fondo un paso; nunca cambia el tamaño.
- Movimiento: transiciones de 150ms en hover y el giro de la flashcard (600ms); el giro se desactiva con `prefers-reduced-motion`.
- Una columna por debajo de 520px de ancho (grilla del quiz).
- Los controles tienen al menos 44px de alto en táctil.

## Iconografía

Librería propuesta, a confirmar: **Phosphor Icons** (licencia MIT), la misma familia en web y en mobile, con los mismos nombres de ícono:

| Plataforma | Paquete | Importación |
| --- | --- | --- |
| React (web) | `@phosphor-icons/react` | `import { Compass } from "@phosphor-icons/react"` |
| React Native | `phosphor-react-native` (requiere `react-native-svg`) | `import { Compass } from "phosphor-react-native"` |

- **Peso:** `regular` en toda la interfaz; `fill` solo para el estado activo (pestaña elegida, favorito marcado) y para el ícono de categoría en las opciones del quiz. No uses `thin`, `light` ni `duotone`: a tamaño chico se pierden y rompen la homogeneidad.
- **Tamaños:** 20 px junto a texto `ui`; 24 px en navegación, barras y dentro de la medalla; 32 px en estados vacíos. Nunca más de 48 px: los íconos no son ilustraciones (para eso está `Sol`).
- **Color:** siempre `currentColor`, heredado del texto: `tinta-suave` en reposo, `azul-texto` activo, `laurel` / `vino` solo al corregir. Nunca dorado sobre azul.
- Un ícono nunca va solo si la acción no es obvia: acompañalo con texto, o con `aria-label` si el botón es solo ícono.
- No mezcles otra librería ni dibujes íconos propios: si falta uno, buscá el equivalente más cercano en Phosphor.

**Mapa de íconos de la app** (nombres de componente, iguales en las dos plataformas):

| Uso | Ícono |
| --- | --- |
| Explorar / Jugar / Repasar / Mis logros | `Compass` / `GameController` / `Cards` / `Trophy` |
| Inicio / Perfil / Ajustes / Buscar | `House` / `UserCircle` / `GearSix` / `MagnifyingGlass` |
| Salas: Próceres / Monumentos / Paisajes | `Medal` / `Bank` / `Mountains` |
| Salas: Comidas / Fechas / Animales | `ForkKnife` / `CalendarDot` / `PawPrint` |
| Elegido / Verificada / En moderación / Rechazada | `CheckCircle` (fill) / `SealCheck` (fill) / `Clock` / `Prohibit` |
| Correcta / Incorrecta | `CheckCircle` / `XCircle` |
| Tiempo / Puntaje / Racha | `Timer` / `Star` / `Lightning` |
| Ficha bloqueada / Pista | `LockSimple` / `Lightbulb` |
| Admin: aprobar / rechazar / editar / borrar | `Check` / `X` / `PencilSimple` / `Trash` |
| Roles admin / superadmin | `ShieldCheck` / `Crown` |
| Avanzar / Volver / Cerrar | `ArrowRight` / `ArrowLeft` / `X` |
| Filtro, etiqueta, opción del quiz y flashcard | el ícono de su sala: 20 px en el filtro, 16 px en la etiqueta, 24 px en la opción del quiz y en la medalla de la flashcard |

## Marca

- El isotipo «Ag» en placa azul se usa solo en favicon e ícono de app, nunca en la navegación. Su archivo aún no está cargado en este sistema.
- Las ligas se muestran como escudos con su nombre y de uno a cinco rombos (Hierro 1 … Litio 5).

## Modo claro y modo oscuro

- Argentum tiene dos modos con los mismos tokens: **claro** (`light`, el principal) y **oscuro** (`dark`). Cada color define su valor para los dos; nunca escribas un hex suelto en una pantalla.
- Claro: `crema` #FBF7F0 de fondo, `papel` en fichas y tarjetas, `tinta` #1B2633 para el texto. Es papel de revista de 1910.
- **Oscuro — Río de la Plata** (`dark`): azul acero sobre tinta azul. `crema` #08101D, `papel` #283D5A (1.7:1 contra el fondo, para que las tarjetas se despeguen), `crema-honda` #0F1A2C, `linea` #405A7A, `linea-fuerte` #8AA3BF, `tinta` #F4ECDC (crema cálida), `tinta-suave` #B9C3CF. El relleno `azul` sube a #215A92 para leerse sobre las tarjetas; `azul-texto` #A3D2F2, `azul-tenue` #36587F.
- Para fijar un modo, poné `data-theme="light"` o `data-theme="dark"` en el contenedor raíz. Por defecto seguí la preferencia del sistema (`prefers-color-scheme`) y ofrecé un selector.
- Las pantallas de ejemplo «ModoClaro» y «ModoOscuro» muestran cada modo completo, lado a lado.

## Todavía no especificado

Ya están en el sistema: alertas y avisos (`Alerta`, `Aviso`), diálogos (`Modal`), formularios (`Campo`, `Casilla`, `Interruptor`), navegación (`Pestanas`), progreso y tiempo del quiz (`Progreso`, `Temporizador`) y estados vacíos (`EstadoVacio`). Faltan, y hasta que existan se arman con los tokens y reglas de arriba:

- **Barra de navegación web y barra de pestañas mobile** (las pantallas de ejemplo la arman a mano).
- **Tarjeta de dato del dashboard** (`cifra` + `rotulo`).
- **Avatar del usuario y menú de perfil.**
- **Tablas del panel admin** (listado de fichas y usuarios, con `EstadoContenido`).
- **Rangos de puntos de cada liga**: los de los ejemplos son provisorios.

---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.Argentum` (9 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs react 18 (not packed in this system: bring your own copy) (`window.React`), react-dom 18 (not packed in this system: bring your own copy) (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` (for the editor’s props panel) onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); load the stylesheet before the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="Argentum.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens only — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers.

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json`, `components/index.d.ts` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` is the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: fill, palette, type, spacing, radius, shadow. (8.4k)

**Components** (`api/components/<Comp>.md`, 11; 2 of them showcase pages)

- **Acciones**: `Boton` — Botón de acción con forma de marquesina de teatro de la Avenida de Mayo: esquinas apenas redondeadas (radio-suave), MAYÚSCULAS espaciadas y un filete fino inte…
- **Contenido**: `Rotulo` — Rótulo de categoría o sobretítulo en mayúsculas espaciadas con un rombo Deco delante · `Ficha` — Ficha de colección con borde de estampilla: cada entidad (prócer, monumento, comida…) es una figurita numerada del álbum Argentum
- **Ornamento**: `Filete` — Separador de doble línea con un adorno central (rombo o sol), heredero del filete de las revistas y cafés porteños del 1900 · `Sol` — Medio sol escalonado Art Déco (o sol entero con entero): el motivo gráfico de Argentum, que cruza el sol del amanecer Deco con el Sol de Mayo
- **Juego**: `Flashcard` — Tarjeta de repaso que se da vuelta: anverso en papel con la pregunta en cursiva, dorso en azul con la respuesta en oro y un sol · `OpcionQuiz` — Opción de respuesta tipo Kahoot: un bloque grande, igual para las cuatro opciones (papel, borde y filete interior en azul-texto)
- `GrillaQuiz` — No anda
- **Progreso**: `EscudoLiga` — Escudo Deco de la liga del usuario: hombros escalonados, un medio sol, el nombre de la liga entre dos filetes y de uno a cinco rombos que marcan el nivel
- **Modos**: `ModoClaro` (showcase page) — ModoClaro · `ModoOscuro` (showcase page) — ModoOscuro
