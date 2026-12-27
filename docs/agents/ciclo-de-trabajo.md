# El ciclo de trabajo

Cómo trabaja el equipo sin que el CTO tenga que revisar cada paso. Es la fuente
de esa regla: `CLAUDE.md`, los agentes y las skills apuntan acá.

**Decisión del CTO (2026-12-23).** El proyecto se construye con agentes y él no
revisa el código línea por línea. Le dio al `delivery-specialist` permiso
permanente para crear tareas, hacer push y mergear a `development` sin
preguntarle. Reemplaza los portones de push y de merge que había hasta ese día.
Es una excepción pedida por él a la regla de proceso vigente (#30).

## Quién hace qué

| Rol | Qué sabe | Qué hace | Qué no hace |
| --- | -------- | -------- | ----------- |
| **Orquestador**: la sesión principal | El «Orden de trabajo», los tickets abiertos y los informes | Elige el próximo ticket, abre la rama, reparte, destraba y le informa al CTO | Escribir código de producto ni leer diffs enteros |
| **`super-architect`** | Alcance, ADR y decisiones pendientes | Resuelve las dudas que cruzan áreas y define lo que falta definir | Seguir tickets |
| **`delivery-specialist`** | El ticket en curso | Corta, publica issues, verifica, commitea, publica y cierra | Código, alcance |
| **Especialistas** | Su ticket y su área | Construyen, y deciden dentro de su área | Commitear ni publicar |

El orquestador no es un agente aparte: solo la sesión principal habla con el CTO
y recibe el informe de todos. Otro agente en el medio duplicaría cada mensaje.

## El ciclo, por ticket

1. **Elegir.** El primer ticket sin bloqueos del «Orden de trabajo», que está en
   el issue de cierre de la etapa (hoy, #269). Los que tienen `espera: usuario`
   se saltean.
2. **Abrir.** El orquestador crea la rama con la skill `abrir-rama`.
3. **Construir.** Un especialista **nuevo** recibe el número del ticket, la rama
   y lo que queda afuera. Lee él el ticket. Termina con el árbol verde.
4. **Revisar.** Otro agente, que no escribió el cambio, lo revisa según la tabla
   de abajo. Lo que bloquea vuelve al **mismo** especialista, con `SendMessage`.
5. **Cerrar.** Un `delivery-specialist` nuevo verifica el cambio contra el
   ticket, commitea, abre el PR, espera las verificaciones y mergea a
   `development`. Después cierra el ticket y desbloquea los que dependían de él.
6. **Terminar la sesión.** El orquestador comprueba el cierre, deja en el próximo
   ticket lo que haya que saber para empezarlo y le informa al CTO. No toma otro.

**Una sesión por ticket** (decisión del CTO, 2026-12-26). Encadenar varios en la
misma conversación pierde el contexto y la trazabilidad. La sesión sigue hasta
que su ticket se pueda cerrar, y el próximo arranca en una nueva. Si un ticket no
entra en una sesión, se divide antes de empezarlo.

**De a un ticket por vez.** Todos comparten el árbol de trabajo, y las pruebas
del catálogo borran y restauran datos en la base local: dos a la vez se pisan.
Sí corren en paralelo las lecturas: revisar, investigar, planificar.

El estado vive en GitHub y no en la conversación. Una sesión nueva retoma con un
«seguí»: lee el «Orden de trabajo», los PR abiertos y la rama actual.

## Quién revisa

Reemplaza la revisión del CTO, así que no se saltea.

| El cambio toca | Revisa |
| -------------- | ------ |
| Una pantalla, estilos, foco o movimiento | `ui-reviewer` |
| Un módulo, la importación, la base o la autorización | Un agente nuevo con la skill `revision-dos-ejes` |
| Las dos cosas | Los dos, en paralelo |
| Solo textos, comentarios o documentación | Alcanza con la verificación del `delivery-specialist` |

Quien revisa devuelve solo lo que **bloquea** y lo que conviene mejorar. Lo
segundo no frena el merge: el `delivery-specialist` lo anota en un ticket si
vale la pena.

## Condiciones para mergear a `development`

Las cumple todas, o no se mergea:

- `pnpm typecheck`, `pnpm lint` y `pnpm test` en verde, y `pnpm build` si toca
  el build o una pantalla. Cuando exista la integración continua (#266), también
  la del PR.
- La revisión que corresponde, sin hallazgos que bloqueen.
- Cada criterio del ticket, verificado, o marcado «a ver por el CTO» si depende
  de su ojo. Esa marca no frena el merge: va al informe del ticket.
- Ninguna prueba, regla de lint ni bandera del compilador aflojada para pasar.

Si `development` queda roto, arreglarlo o revertirlo va antes que cualquier otro
ticket.

## Las dudas: quién las resuelve

1. **Es de tu área:** decidí vos y anotá la suposición en el informe.
2. **Es del área de otro:** se la preguntás a su dueño.
3. **Cruza áreas, o toca alcance o arquitectura:** `super-architect`. Decide con
   los ADR y los documentos, y lo deja escrito.
4. **No la puede resolver él:** el orquestador la guarda para el CTO, el ticket
   lleva `espera: usuario` y **se sigue con otro**.

Lo mismo con un trabajo que no sale: después de **dos intentos** fallidos va al
arquitecto. Si tampoco sale, se deja la rama sin mergear, se anota qué se probó
y se avanza.

Un especialista no le escribe al CTO: termina su turno con la pregunta y el
orquestador la lleva a quien corresponda.

### Qué decide el arquitecto sin preguntar

Todo lo que se puede revertir barato y está dentro del alcance aprobado:
contratos entre módulos, una dependencia gratuita y mantenida que pase su regla
de la puerta, cómo se divide un ticket, el orden de trabajo y las entradas de
`decisiones-pendientes.md` cuyo disparador se cumplió. Lo importante va a un ADR.

### Qué es siempre del CTO

- Mergear a `main` y desplegar.
- Toda escritura en producción, en cada ejecución (ADR 0024 y 0025).
- Gastar dinero, contratar servicios, y cargar o cambiar claves.
- Cambiar qué entra en una etapa (hoy, ADR 0031) o una decisión que tomó él.
- Los hechos, los textos y los derechos de imagen de las fichas.
- El gusto: dos caminos de diseño válidos que el sistema Argentum no decide.
- Guardar datos personales nuevos, y borrar algo que no se puede recuperar.
- Cambiar las guardas (`.claude/hooks/`) o los permisos (`.claude/settings*.json`).

## Qué le llega al CTO

Un informe **por ticket**, al terminar la sesión. En lenguaje de producto, sin
detalle de código:

1. Qué puede hacer ahora un visitante que antes no podía, y dónde verlo.
2. Qué salió mal o quedó a medias.
3. Las preguntas acumuladas, cada una con su recomendación.

Antes de eso se lo interrumpe solo por un problema de seguridad, algo roto en
producción o una pérdida de datos.

## Cuidar el contexto

- **Informes de hasta diez líneas** entre agentes: qué quedó hecho, qué se
  verificó y con qué, qué falta y las suposiciones. Sin pegar código ni salidas.
- **Un agente nuevo por ticket.** Se retoma uno anterior solo para corregir ese
  mismo ticket: arrastrar una conversación larga cuesta más que empezar de cero.
- **El encargo dice qué, no cómo**, y nombra los archivos de referencia en vez de
  copiarlos.
- **Buscar y leer mucho** va a un agente `Explore` con un modelo económico, que
  devuelve la conclusión. Lo que afirma se comprueba antes de decidir con eso.
- El orquestador y el arquitecto leen conclusiones. Abren un archivo solo si dos
  informes se contradicen o si la decisión depende de ese detalle.

## Revisar este marco si

- Un error que el CTO encuentra en `development` había pasado la revisión: se
  ajusta la tabla de quién revisa.
- Los tickets se traban seguido en el mismo lugar.
- Hace falta avanzar con dos a la vez: exige una base de pruebas por árbol.
