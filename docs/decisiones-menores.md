# Decisiones menores

Decisiones **chicas y baratas de revertir** que no merecen un ADR (ver los tres
criterios en `adr/README.md`: caras de revertir, sorprendentes sin contexto,
resultado de un trade-off real) pero que, si no se escriben, se discuten de
nuevo cada vez que alguien las roza. Una línea de contexto, la decisión, el
motivo y quién la ejecuta.

Si una entrada crece, o su reversión deja de ser barata, se promueve a ADR.

Las decisiones que se **posponen** viven en `decisiones-pendientes.md`, no acá.

---

## 1. El alias `@/` se borra

- **Decisión (2026-10-02, #158):** se elimina el alias `@/*` de `tsconfig.json`
  (`paths`) y de `vitest.config.mts` (`resolve.alias`). Los imports dentro de
  `src/` son relativos, con extensión (ADR 0011).
- **Contexto.** El alias no tiene un solo uso en `src/`, `contenido/` ni
  `scripts/`. El ADR 0011 ya lo anotaba como deuda (no funciona bajo `node`, y
  la importación del contenido corre bajo `node`) con un disparador que nunca
  se cumplió. El ADR 0016 escribe `@/db/*` y `@/catalogo/*` como **notación** de
  sus reglas; el límite que las hace cumplir es el `no-restricted-imports` de
  `eslint.config.mjs`, que ya está escrito con globs que no dependen del alias.
- **Motivo.** Es configuración que no resuelve ningún problema presente, y deja
  abierta una puerta que el ADR 0011 documenta como ya cerrada: el primer `@/`
  que alguien escriba en la cadena de la importación rompe en ejecución, no en
  compilación. Sin el alias, `tsc` lo rechaza en el momento.
- **Costo de revertir:** dos líneas. Si algún día hace falta, se agrega con su
  caso concreto.
- **Los ADR no se editan.** El 0016 y el 0011 siguen diciendo `@/`; léase como
  notación de ruta, no como alias de resolución. No hace falta un ADR que lo
  supersede: ninguna regla cambia, solo desaparece una declaración sin uso.
- **Ejecuta:** `backend-specialist` (el `delivery-specialist` reparte el ticket).

## 2. La skill del eje 2 del `ui-reviewer` sigue siendo `next-best-practices`

- **Decisión (2026-10-02, #158):** no se cambia el agente. El eje 2 —límites del
  framework: Server y Client Components, convenciones de archivos, APIs
  asíncronas— es territorio de `next-best-practices`, la misma que traen
  precargada `frontend-specialist` y `backend-specialist`. Lo que está mal es la
  frase de `CLAUDE.md`, no el agente.
- **Contexto.** `CLAUDE.md` llama a `vercel-react-best-practices` "*la* fuente
  sobre React y Next.js". Esa skill es de **rendimiento** (cascadas, bundle,
  re-renders), y el propio `frontend-specialist` la invoca solo con una
  medición. Las dos skills no compiten: cubren cosas distintas.
- **Motivo.** El revisor audita límites y correctitud, no rendimiento; darle
  `vercel-react-best-practices` lo empujaría a reportar micro-optimizaciones
  que la regla del proyecto dice no aplicar sin medición.
- **Reparto vigente:** `next-best-practices` para convenciones y límites del
  framework; `vercel-react-best-practices` para rendimiento de React y Next;
  entre ambas y la `react-best-practices` del plugin, gana la de
  `vercel-react-best-practices` en lo que es rendimiento. En todo caso, los ADR
  y `CONTEXT.md` ganan.
- **Ejecuta:** corregir la salvedad de `CLAUDE.md` (ver el informe del #158;
  `CLAUDE.md` queda fuera de `docs/`, lo edita la sesión principal).

## 3. #84 y #92 son notas, no tickets: se cierran

- **Decisión (2026-10-02, #158):** se cierran las dos, con un comentario que
  apunta a dónde quedó cada pregunta. No se reescriben como tickets.
- **#84 (salas del catálogo).** Sus tres preguntas ya tienen respuesta en el
  código y en las reglas existentes:
  1. *Qué devuelve el módulo:* no hace falta una función nueva. La pantalla
     cuenta con `listarPorTipo` (ver el encabezado de
     `src/app/salas-del-catalogo.datos.ts`, ticket #88). El título del issue
     pide "endpoints", que choca con el ADR 0016 Regla 2: no hay HTTP interno.
  2. *Qué identificador cruza la costura:* el discriminador `tipo` de la tabla
     `entidad` (ADR 0001), no el nombre visible. Ya es lo que hace el código.
  3. *Coherencia entre el total del hero y la suma de las salas:* si ambos
     salen de las mismas llamadas a `listarPorTipo`, no pueden desincronizarse.
     **No verificado** que el hero hoy lo haga; es un chequeo para quien cierre
     el #88, no una decisión.
  Lo único de producto que queda abierto (cómo se muestra una sala sin fichas)
  ya tiene su respuesta provisoria en el código: cero honesto. Lo decide el
  usuario si le molesta, no hace falta un ticket para eso.
- **#92 (mazo de repaso).** Es la misma pregunta que `decisiones-pendientes.md`
  §2 (dónde se registra una respuesta y a quién pertenece) y §4 (el contrato de
  `aprendizaje`, incluido cómo se arma el mazo). Mantenerla abierta duplica esas
  entradas y la vuelve a escribir sin disparador. Su contenido ya está en §4,
  que ahora la cita como origen.
- **Por qué cerrar y no reescribir.** Un ticket es una rebanada que alguien
  puede tomar y terminar. Ninguna de las dos lo es: la una ya está hecha y la
  otra depende de un módulo que no existe y de decisiones que nadie tomó. Un
  issue abierto con la etiqueta `question` que dice "esto no es un ticket" es
  ruido en el tracker.
- **Señal para retomar #92:** el arranque de la rebanada de `aprendizaje`
  (disparador de §4); ahí nace el ticket real, con el contrato diseñado.
  **Cumplida el 2026-12-27 con #267:** cómo se arma el mazo está en
  `src/aprendizaje/aprendizaje.ts`.
- **Ejecuta:** `delivery-specialist`, sobre el tracker (ver el informe del #158).

## 4. Cuatro skills de flujo git/GitHub para el `delivery-specialist`

- **Decisión (2026-10-03):** se crean `abrir-rama`, `commitear-con-ticket`,
  `publicar-issues` y `publicar-pr` en `.claude/skills/`. Son procedimientos
  cortos que remiten a `convenciones-git` y a `docs/agents/issue-tracker.md`;
  no repiten sus reglas.
- **Excepción a la regla de proceso vigente** (no crear skills de proceso hasta
  #30): la pidió el usuario. No sienta precedente.
- **Motivo.** El `delivery-specialist` pesa unas 35 KB y las secciones 7, 8, 9 y
  9-bis de ese archivo son procedimiento. En una skill se carga solo cuando se
  usa, y no se precarga en el frontmatter del agente.
- **Costo de revertir:** borrar cuatro carpetas.
- **Hecho (2026-12-23):** esas secciones se recortaron del agente, que ahora
  apunta a las skills (§11).
- **Ejecuta:** sesión principal.

## 5. Qué entra en `docs/marca/`

> **Actualizada por el ADR 0033 (2026-12-24).** El sistema vigente es la copia de
> `docs/marca/system-argentum/`, que se reemplaza entera y no se edita a mano. Lo demás
> sigue igual: las extensiones nuevas van en la skill `identidad-argentum`.

- **Decisión (2026-10-04, auditoría de marca y UI):** los documentos de
  `docs/marca/` (sistema de diseño v1 y v2) son el insumo histórico que
  adoptaron los ADR 0008 y 0015, y no se reescriben. Solo reciben dos cosas:
  - **remisiones**: un aviso que apunta al ADR que corrige un punto, como la
    del #165 en v1;
  - **las extensiones ya escritas y marcadas con su ticket**, como la de foco
    y objetivo táctil del #58 en v2 §6, que se quedan donde están.
- **Las extensiones nuevas no van ahí.** Un token, un componente o una regla de
  uso que la marca no traía se escribe en la skill `identidad-argentum`, que es
  un resumen citable, no la fuente.
- **Contexto.** Hoy conviven tres capas: el documento de v1, el de v2 y los ADR
  que los corrigen (0008, 0015, 0028). Si además las extensiones nuevas se
  escriben dentro de los documentos, ya no se distingue qué trajo la marca, qué
  corrigió un ADR y qué agregó el equipo.
- **Motivo.** Cada cosa tiene un solo lugar: lo decidido está en el ADR, lo
  vigente y aplicable en la skill, y el origen en `docs/marca/`.
- **Costo de revertir:** nulo; es una regla de dónde se escribe.
- **Ejecuta:** el `brand-specialist`, al registrar cualquier extensión.

## 6. El prefijo `cat` de los tokens significa *tipo*, y el `provisorio` se va con su condición

> **Vence con la migración del ADR 0033 (2026-12-24).** El color pasa a ser del
> capítulo, así que los tokens `cat-*` y `*-provisorio` se borran.
>
> **2026-12-27 (#267):** los dos `tarjetas-*-provisorio` ya se borraron, con la
> pantalla de tarjetas. No hubo renombre. Con #268 se fueron los últimos `cat-*`,
> que solo usaba el quiz: la entrada queda cumplida.

- **Decisión (2026-10-04, auditoría de marca y UI):**
  - Los tokens `--color-cat-*` conservan el nombre. `cat` es un nombre heredado
    de v1, que hablaba de «categorías de contenido», y en este proyecto
    significa **tipo** de entidad, el término de `CONTEXT.md`. Ese glosario
    pide evitar «categoría» en el dominio, pero un prefijo de token no es
    vocabulario del dominio.
  - `--color-tarjetas-carta-provisorio` y su par
    `--color-tarjetas-dorado-provisorio` se renombran **cuando cada uno deje
    de ser provisorio**: el sufijo se cae junto con la condición que lo
    justificaba. No se renombran antes.
- **Contexto.** La auditoría marcó los dos nombres como posibles
  inconsistencias.
- **Motivo.** Renombrar `cat` toca clases en varias pantallas sin cambiar nada
  visible ni corregir ningún error. Alcanza con dejar escrito qué significa.
  El sufijo `provisorio` sí dice algo verdadero hoy, y mantenerlo mientras lo
  sea es lo correcto.
- **Costo de revertir:** un buscar y reemplazar.
- **Ejecuta:** el `brand-specialist` registra el significado de `cat` en
  `identidad-argentum`. El renombre de cada token `tarjetas-*-provisorio`
  entra en el ticket que lo saque de provisorio.

## 7. Los conflictos de `development` → `main` los resuelven los agentes; el merge a `main` sigue siendo del usuario

- **Decisión (2026-10-04, pedido del usuario):**
  - Cuando `development` → `main` tiene conflictos, el `delivery-specialist`
    abre `chore/<n>-reconcile-main` desde `development`, mergea `origin/main`
    en ella y convoca al dueño de cada archivo en conflicto para resolverlo.
    Árbol verde, commit con ticket y PR **contra `development`**. Se mergea con
    merge commit, no con squash. (Los dos portones que pedía este paso los
    reemplazó §11.)
  - Con `development` limpio respecto de `main`, el `delivery-specialist` abre
    el PR `development` → `main` (`gh pr create --base main --head development`,
    con confirmación del usuario). Es lo único nuevo que puede hacer contra
    `main`.
  - Siguen siendo del usuario: mergear ese PR a `main` y desplegar. Ningún agente
    pushea ni mergea a `main`.
- **Contexto.** El PR #198 quedó en conflicto en diez archivos. Hay precedente
  de reconciliación a mano (#128, #129, #148). La causa de fondo es que
  `development` se mergeó a `main` con **squash** (`Development (#192)`): `main`
  no quedó como ancestro de `development` y el historial diverge de nuevo cada
  vez.
- **Motivo.** Abrir un PR no cambia producción: no escribe en `main`, no
  despliega y el usuario lo revisa antes de mergear. Por eso no roza los ADR
  0024, 0025 ni 0027 (que gobiernan escrituras en Neon y Vercel de producción),
  y alcanza con esta entrada, sin ADR de proceso (CLAUDE.md, «Regla de proceso
  vigente»). La resolución es del dueño del archivo, no del `delivery-specialist`,
  que no escribe código. Un conflicto entre dos decisiones incompatibles no se
  resuelve: se pregunta.
- **Regla de fondo.** El PR `development` → `main` se mergea con **merge commit,
  no con squash**; el de reconciliación, igual. Es lo que evita que el conflicto
  vuelva.
- **Cómo se resuelve (agregado 2026-10-09, lo que dejó #218).**
  - Los conflictos de `.claude/hooks/` se resuelven **primero**, con Edit o
    Write, y cada hook se verifica con `bash -n` antes de seguir. Un hook con
    marcadores de conflicto no parsea y bloquea todo Bash del clon, incluida la
    sesión principal: pasó en #218 con `limitar-gh.sh`.
  - El atajo verificable: si el árbol del commit de `main` es idéntico al de un
    ancestro de `development` (lo que deja un squash), todos los conflictos se
    resuelven con el lado de `development`, y el árbol resultante tiene que ser
    igual a `origin/development^{tree}`. Si no es igual, el atajo no aplica y se
    resuelve archivo por archivo.
- **Costo de revertir:** quitar el permiso de la guarda y un párrafo del agente.
  Si el flujo crece (más ramas, más gente), se promueve a ADR.
- **Ejecuta:** `delivery-specialist`; la sesión principal edita `limitar-gh.sh`.

## 8. Las imágenes del catálogo entran solo en dominio público

- **Decisión (2026-10-10, `super-architect` por delegación del CTO):** una
  imagen entra al contenido curado solo si está en dominio público. El
  conjunto cerrado de licencias del descriptor queda en `dominio-publico`.
- **Contexto.**
  - #30 pedía dominio público, y el descriptor admitía además `cc0`,
    `cc-by`, `cc-by-sa` y `propia`.
  - Ningún ADR fijaba la política: el 0009 exige declarar crédito y
    licencia, y el 0004 nombra los derechos de uso como riesgo.
- **Motivo.**
  - Cada licencia CC con atribución trae obligaciones propias (la forma
    del crédito, el aviso de cambios y, en `cc-by-sa`, compartir igual) que
    ningún documento del proyecto analizó.
  - `propia` («uso propio, con permiso») depende de un permiso que ni el
    descriptor ni la importación pueden verificar.
  - CC0 es una renuncia del autor con una licencia de respaldo, no el
    dominio público por vencimiento del plazo. Entra por el mismo disparador
    que las demás.
  - Ninguna ficha necesita hoy otra licencia.
- **Disparador para revisarla:** una ficha que el CTO quiere incluir no
  tiene imagen en dominio público. Entonces se agrega esa licencia sola, con
  sus obligaciones escritas: cómo se muestra el crédito y si el recorte del
  medallón cuenta como cambio.
- **Costo de revertir:** bajo; una línea del descriptor, otra de la tabla de
  etiquetas y esta entrada.
- **Ejecuta:** el `backend-specialist` en el descriptor; el
  `frontend-specialist` en la tabla de etiquetas de la ficha.

## 9. Toda ficha curada lista en su encabezado las fuentes de sus hechos

- **Decisión (2026-10-10, `super-architect` por delegación del CTO, #177):**
  el comentario de encabezado de cada `contenido/<tipo>/<slug>.ts` lista las
  fuentes que sostienen los hechos de la ficha, agrupadas por bloque.
  - Para una obra: autor, título y año.
  - Para una fuente web: URL y fecha de consulta.
  - Para un hecho aportado por el CTO: «aportado por el CTO en #<ticket>».

  El dossier completo del `historiador-specialist` lo publica el
  `delivery-specialist` como comentario en el ticket de la ficha.
- **Contexto.** El ADR 0014 deja el dossier en el informe del historiador, y
  el de #51 se perdió: la ficha de Belgrano quedó citando un dossier que no
  existe.
- **Motivo.** El encabezado es lo único versionado junto a la ficha, y es la
  trazabilidad que pide el ADR 0004. No cambia el ADR 0014: el dossier sigue
  siendo el informe; lo que se versiona es la lista de fuentes.
- **Disparador para promoverlo a campo del descriptor:** que se decida
  mostrar las fuentes en la ficha, o que una ficha llegue a cerrarse sin
  ellas.
- **Costo de revertir:** bajo; es un comentario por archivo.
- **Ejecuta:** el `backend-specialist` al cerrar cada ficha; el
  `delivery-specialist` lo verifica contra el ticket.

## 10. Tarjetas y Quiz siguen en la nav, con el rótulo «vista previa» — cumplida

> **2026-12-27 (#267 y #268):** las dos pantallas ya leen datos reales de
> `aprendizaje`, y el rótulo se quitó de la barra. Tampoco queda una pantalla
> de resultado: es el final de la partida, en `/quiz`, y `/quiz/resultado`
> redirige ahí.

- **Decisión (2026-10-11, CTO, #175):** «Tarjetas» y «Quiz» siguen en la
  navegación principal, con un rótulo visible de «vista previa» que dice que
  todavía muestran datos simulados. «Resultado» sale de la nav: se llega desde
  el quiz.
- **Contexto.** La nav mostraba las pantallas simuladas al lado de las reales
  como si fueran iguales, y #175 pedía elegir entre rotularlas o sacarlas.
- **Motivo.** Sacarlas esconde lo que el producto va a ser; dejarlas sin
  rótulo le promete al lector algo que todavía no existe. El rótulo las deja a
  la vista sin engañar.
- **Disparador para quitar el rótulo:** que la pantalla lea datos reales de su
  módulo (`aprendizaje` para Tarjetas y Quiz). Ese día su `*.datos.ts` deja de
  decir «simulado» en el encabezado y el rótulo se va en el mismo ticket.
- **Costo de revertir:** bajo; un ítem de la nav y esta entrada.
- **Ejecuta:** el `frontend-specialist`, con la forma del rótulo según la skill
  `identidad-argentum` (sin color como único portador de significado).

## 11. El equipo trabaja sin portones del CTO hasta `development`

- **Decisión (2026-12-23, CTO):** el `delivery-specialist` crea tareas, hace push
  y mergea a `development` sin preguntar. La sesión principal es el orquestador;
  no se crea un agente aparte. El CTO recibe un informe por tanda y solo las dudas
  que el `super-architect` no puede resolver. El detalle está en
  `docs/agents/ciclo-de-trabajo.md`.
- **Contexto.** Había tres aprobaciones por trabajo: el corte, el push y el merge.
  El PR #260, de una línea, llevaba casi dos meses esperando. El CTO aclaró que no
  revisa el código en detalle, así que esa espera no agregaba control.
- **Qué reemplaza su revisión.** Las pruebas en verde, un revisor que no escribió
  el cambio y la verificación contra el ticket. `main` y producción no cambian:
  siguen siendo suyos (§7, ADR 0024 y 0025).
- **Riesgo aceptado.** Van a llegar a `development` errores que nadie vio. No
  llegan al público hasta el merge a `main`, y se revierten.
- **Excepción a la regla de proceso vigente** (#30), pedida por él.
- **Costo de revertir:** bajo; devolver los portones a `publicar-pr` y a
  `ciclo-de-trabajo.md`.
- **Ejecuta:** la sesión principal.

## 12. Una skill para sumar fichas, `ficha-curada`

- **Decisión (2026-12-27, CTO):** se crea `.claude/skills/ficha-curada/`, con el
  recorrido de una ficha, la plantilla de su ticket y un script que cuenta la
  prosa contra los rangos de `voz-narrativa` §2. Remite a las reglas que ya
  existen; no las repite.
- **Contexto.** El recorrido estaba repartido entre tres agentes, dos skills y
  varios ADR, y cada ticket lo volvía a escribir (#243, #246). Lo que se salteó
  costó arreglos: el dossier de Belgrano se perdió (#177) y su retrato sigue
  provisorio (#245).
- **Qué fija que no estaba escrito.** El dossier se publica en el ticket **antes**
  de que el CTO lo apruebe, y el texto final se aprueba **antes** del commit.
- **Excepción a la regla de proceso vigente** (#30), pedida por él con cuatro
  fichas curadas. No sienta precedente.
- **Revisar si:** la quinta ficha (#30) muestra un paso que falta o que sobra, o
  si entra una ficha de otro tipo.
- **Costo de revertir:** borrar una carpeta y su fila en `CLAUDE.md`.
- **Ejecuta:** la sesión principal.
