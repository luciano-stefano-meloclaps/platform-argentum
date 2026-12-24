# 0034 — Las fichas se agrupan en cinco capítulos, que se derivan del tipo

- **Estado:** Aceptado
- **Fecha:** 2026-12-24
- **Decide:** el CTO, los cinco capítulos y que las cuatro fichas actuales van en
  Próceres; el `super-architect`, el modelo

## Decisión

El catálogo se agrupa en **cinco capítulos fijos**, siempre en este orden:

| N.º | Capítulo | Color | Ícono de Phosphor | Tipos que reúne hoy |
| --- | -------- | ----- | ----------------- | ------------------- |
| I | Historia | `vino` | `scroll` | — |
| II | Geografía | `celeste`; ícono, borde y texto en `celeste-700` (ADR 0033) | `mountains` | — |
| III | Arquitectura | `violeta` | `buildings` | — |
| IV | Cultura | `laurel` | `music-notes` | — |
| V | Próceres | `marino` | `feather` | `procer` |

Reemplazan a las **salas**, que eran una por tipo.

1. **Un capítulo no es un tipo.** El **tipo** dice qué campos tiene una entidad;
   el capítulo, bajo qué tema la encuentra el lector. Cada tipo pertenece a un
   solo capítulo, y un capítulo puede reunir varios tipos o ninguno todavía.
2. **El capítulo de una ficha se deriva de su tipo.** No se escribe en la ficha
   curada ni se guarda en la base.
3. **El dato vive en código, en un solo archivo de la capa web**,
   `src/app/capitulos.ts`, sin React ni consultas. Tiene la lista de los cinco,
   con número, nombre, color e ícono, y a qué capítulo pertenece cada tipo:

   ```ts
   satisfies Record<Entidad["tipo"], IdDeCapitulo>
   ```

   Con esa forma, un tipo nuevo sin capítulo **no compila**. Comprobado contra el
   módulo real: si falta un tipo, `TS1360`; si sobra uno, `TS2353`.
4. **El MVP no cambia el esquema, el descriptor, las fichas curadas ni la interfaz
   de `catalogo`.** No hay migración ni importación.

### Qué pasa en las pantallas

- **Portada.** Las seis salas dejan su lugar a los cinco capítulos. Se ven los
  cinco, como en el diseño. El que no tiene fichas no es enlace ni recibe foco, y
  lo dice con palabras: «Todavía sin fichas».
- **Catálogo.** Un capítulo sin fichas no aparece como grupo ni como filtro.
  Próceres es el **V** aunque sea el único: el número es del capítulo, no de la
  lista.
- **Enlaces.** Un capítulo no tiene ruta propia: se enlaza a su grupo dentro del
  listado, `/catalogo#proceres`. Así `/catalogo` sigue prerenderizada.
- **Ficha.** Las migas y la etiqueta muestran el capítulo, nunca el tipo.
- **Número de ficha.** Es la posición de la ficha dentro de su capítulo, en el
  orden en que las devuelve el módulo. Se calcula al mostrarla y es la misma en el
  listado y en la ficha. No identifica a la entidad, que para eso tiene su
  **slug**, y puede cambiar cuando entra otra.
- **Bajada del capítulo.** El diseño trae una para la portada y otra para el
  Catálogo. Cada pantalla usa la suya, en su `*.datos.ts`.
- **Tarjetas y quiz.** Los **distractores** se siguen tomando del mismo **tipo**,
  no del mismo capítulo, porque dependen de los campos.

### Cómo entran los otros cuatro

Con su primera ficha: se escribe el descriptor del tipo nuevo, se lo suma al
registro y el compilador pide su capítulo. Lo que ya existe no se toca. Qué tipos
abren cada capítulo queda en
[`decisiones-pendientes.md`](../decisiones-pendientes.md) §14.

### Cómo se leen los documentos anteriores

- Ningún ADR vigente definía la sala: estaba en `CONTEXT.md` y en el ADR 0032,
  supersedido por el [0033](0033-la-biblia-es-el-sistema-de-diseno.md).
- Donde el [ADR 0031](0031-alcance-del-mvp.md) acepta «cinco salas de la portada
  siguen vacías», léase cuatro capítulos. El alcance del MVP no cambia.
- El [ADR 0029](0029-los-datos-de-pantalla-son-la-vista-modelo.md) nombra
  `salas-del-catalogo` como archivo. Su regla no cambia cuando el archivo se va.

## Contexto

Hay cuatro fichas curadas, todas de tipo `procer`, el único con descriptor. La
portada enumera seis salas con el nombre de seis tipos previstos, y cinco están
vacías. El diseño del CTO agrupa las fichas en cinco capítulos temáticos.

## Problema

Los capítulos no coinciden con los tipos: Historia o Cultura van a reunir cosas
con campos distintos. Hay que decidir de dónde sale el capítulo de cada ficha sin
construir hoy lo que solo van a necesitar los otros cuatro.

## Alternativas consideradas

- **A. Derivarlo del tipo**, con la correspondencia en código.
- **B. Escribirlo en cada ficha curada**, como campo de los **datos**.
- **C. Una columna `capitulo` en la tabla `entidad`.**
- **D. Que el capítulo sea el tipo**, con cinco descriptores.

## Trade-offs

| Alternativa | A favor | En contra | Costo de revertir |
| ----------- | ------- | --------- | ----------------- |
| A | No toca base, fichas ni módulo; el compilador exige que nadie quede sin capítulo | Dos entidades del mismo tipo no pueden estar en capítulos distintos | Bajo: pasar a la B es sumar un campo y volver a importar |
| B | Cada ficha elige | Hoy las cuatro repetirían el mismo valor, y se podrían contradecir | Bajo |
| C | Se podría filtrar en la base | Una migración para un dato que nadie consulta por SQL, con cuatro filas | Medio |
| D | Un concepto menos | Obliga a que un edificio y una avenida, o el tango y el fileteado, tengan los mismos campos | Alto: descriptores, contenido e importación |

## Decisión elegida

La **A**, para todo el sitio.

## Motivo

Es la única que no pide nada que hoy no exista. Con un solo tipo, cualquier otra
guarda un dato que vale siempre lo mismo.

El archivo va en la capa web porque hoy solo ella usa el capítulo: el módulo no
decide nada con él. El color y el ícono son presentación, y el ADR 0016 ya la
puso de ese lado.

## Consecuencias

**Aceptamos:**
- Una entidad no elige su capítulo. El Cabildo, que podría ser Historia o
  Arquitectura, va donde vaya su tipo.
- El número de una ficha puede cambiar al publicar otra del mismo capítulo.

**Obtenemos:**
- Los capítulos salen en la portada, el Catálogo y la ficha sin trabajo de
  backend ni de base.
- `listarPorTipo` deja de recibir tipos que no existen, y se puede estrechar
  (`decisiones-pendientes.md` §9).

**Deuda técnica asumida:**
- Con un solo tipo, el Catálogo pide `procer` y nada más. Cuando entre el segundo,
  ese ticket decide si pide tipo por tipo o si el módulo suma una función que
  devuelva todas las entidades.

**Revisar si:**
- Dos entidades del mismo tipo tienen que ir en capítulos distintos: el capítulo
  pasa a ser un campo de la ficha curada (alternativa B).
- Un módulo necesita el capítulo, por ejemplo para un mazo por capítulo: el
  archivo se muda a `catalogo`.
- El número de ficha se empieza a citar o a coleccionar: ahí tiene que ser fijo.
