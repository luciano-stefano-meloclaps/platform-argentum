# Decisiones pendientes

Acá vive lo que **todavía no se decidió**, a propósito.

Una decisión se posterga cuando tomarla hoy sería decidir sin información: el
caso que la va a necesitar no existe todavía, y anticiparlo es diseñar para un
problema imaginado. Pero una decisión postergada y no escrita **se decide sola
por acumulación**: la toma implícitamente el primero que escribe código que la
roza, y nadie se entera. Este archivo existe para que eso no pase.

## Qué lo distingue de un ADR

| | `docs/adr/` | Este archivo |
| --- | --- | --- |
| Contiene | Lo que **ya** se decidió | Lo que **todavía no** se decidió |
| Se escribe | Cuando la decisión se aprueba | Cuando la decisión se posterga |
| Vida | Permanente: un ADR no se borra, se supersede | Temporal: la entrada se va cuando se decide |

**Cuando el disparador de una entrada se cumple, la entrada se saca de acá y
nace un ADR.** No conviven: si hay un ADR sobre el tema, la entrada acá está de
más.

Una decisión merece una entrada acá con los mismos criterios con los que
merecería un ADR (ver [`adr/README.md`](adr/README.md)): es cara de revertir,
condiciona otras decisiones, toca el modelo de datos o de despliegue, o define
un límite entre componentes. Lo trivial y reversible no entra: el ruido le quita
valor a lo que sí importa.

## Estructura de una entrada

Cuatro cosas, y las cuatro son obligatorias:

1. **Qué está pendiente** — la pregunta, enunciada como pregunta.
2. **Por qué no se decide hoy** — qué información falta.
3. **Disparador** — el hecho concreto y observable que obliga a decidir. No una
   fecha ni una sensación: un evento que se puede reconocer cuando pasa.
4. **Regla interina** — qué rige mientras tanto, para que el vacío no se llene
   solo. Si no hay ninguna, decilo explícitamente: eso también es información.

---

## 1. Política de errores — resuelta

**Decidida en el [ADR 0026](adr/0026-politica-de-errores-de-los-modulos.md).**
El disparador se cumplió con el módulo `identidad` (ADR 0019), antes que con
moderación: ausencia esperada como `undefined`, decisión del usuario como
resultado `{ ok: false, mensaje, campo? }`, y fallo del programa como
excepción. La entrada queda solo como marcador, para no renumerar las demás:
el código y otros documentos las citan por número.

---

## 2. Identidad del visitante para el progreso

**Qué está pendiente.** ¿A quién pertenece un **evento** de progreso cuando el
que juega es un **visitante**? Desde el ADR 0019 existen las cuentas, pero usar
el producto no exige iniciar sesión —el **visitante**, según `CONTEXT.md`, no es
un rol sino la ausencia de sesión—, y el **progreso** necesita atribuir cada
evento a alguien para poder sumar **puntos** y calcular la **liga** y las
**áreas flojas**.

Las candidatas obvias van desde no persistir nada y tener el progreso en la
memoria de la pestaña, hasta un identificador anónimo en el navegador que
después haya que reconciliar con la cuenta real cuando el usuario se registre.
Cada una empuja el modelo de datos en una dirección distinta.

**Por qué no se decide hoy.** Porque depende de dos cosas: si el progreso
tiene que sobrevivir al cierre del navegador —una pregunta de producto, no
técnica, todavía abierta— y qué forma tiene la cuenta. **La segunda ya se
conoce** (nota del ADR 0019, abajo). Decidirlo ahora fijaría la clave de la tabla de eventos
sin saber con qué se va a reconciliar, que es exactamente el tipo de error que
después cuesta una migración de datos.

Hay además una dimensión que no es técnica y que hay que resolver antes de
elegir: la audiencia del producto arranca a los **doce años** (ADR 0012), y a
los doce se sigue siendo menor, así que persistir un identificador por navegador
es una decisión sobre datos de menores, no un detalle de implementación.

**Disparador.** El arranque de la **rebanada 5 (progreso)**. Bloquea esa
rebanada por completo: no se corta en tickets hasta que exista el ADR.

**Regla interina.** Ninguna, y es deliberado: **hasta la rebanada 5 no se
persiste nada de progreso.** Las **tarjetas** de la rebanada 3 se diseñan sin
guardar resultados. Si aparece la tentación de guardar "algo mínimo" antes de
tiempo, es señal de que el disparador ya se cumplió y toca escribir el ADR.

**Nota del ADR 0031.** El progreso quedó fuera del MVP, así que el disparador no
se cumple antes de cerrarlo. La regla interina pasa a ser también alcance: el
MVP no persiste nada, ni de las tarjetas ni del quiz.

**Nota del ADR 0019.** La forma de la cuenta quedó fijada: un usuario de
Better Auth, con email y contraseña o Google, y su sesión. Eso resuelve una de
las dos incógnitas; la otra —qué pasa con el progreso del visitante, y si se
reconcilia con la cuenta cuando se registra— sigue abierta, y el disparador no
cambia.

**Nota del ADR 0012.** Esta entrada se escribió cuando el producto era para
chicos de ocho años, y su dimensión no técnica era el nudo del asunto. Con la
audiencia de doce en adelante **se aflojó, pero no desapareció**: el párrafo de
arriba ya está redactado con la audiencia vigente. Deja de ser el nudo de esta
decisión; no deja de ser una consideración.

---

## 3. La versión para chicos

**Qué está pendiente.** El ADR 0012 dio vuelta la audiencia y pospuso la versión
para chicos; el usuario aclaró después que va a vivir **dentro de la misma
aplicación**. El **ADR 0013 ya cerró la parte de modelo**: una entidad es una
fila con un solo slug, el registro de lectura es un parámetro de lectura y las
dos prosas viven dentro de `datos`. Lo que queda abierto es más chico y más
concreto:

1. **La forma exacta dentro de `datos`.** Dos candidatas vivas: campos paralelos
   planos (`semblanzaChicos`) u objeto anidado (`prosa: { epico, chicos }`).
2. **Quién elige el registro**: el lector con un control, o el producto por él.
3. **Si el progreso y las tarjetas se comparten** entre los dos registros o se
   separan. Una **entidad** es la misma; un **evento** de progreso sobre ella,
   no está claro.
4. **Si la identidad visual se bifurca** —«quizás otro diseño», dijo el usuario—,
   lo que reabriría la sección 8 del ADR 0008, que hoy quedó sin objeto.

**Por qué no se decide hoy.** Porque todavía falta la información que haría
elegible una de las formas. Las pantallas del catálogo ya existen —`/catalogo` y
`/catalogo/[slug]` están entregadas— y la única ficha escrita ya está en
registro épico, así que las dos premisas originales de este párrafo caducaron.
Lo que **no** caducó es el disparador: nadie pidió una ficha para chicos y hay
**una** ficha publicada, no diez. Con una sola no se sabe cuánto cuesta escribir
la prosa de una, ni si el formato aguanta a escala, que es exactamente lo que
hay que saber para elegir entre campo paralelo y objeto anidado. Elegir hoy la
forma de los **datos** y la de la navegación sin haber visto funcionar ninguna
de las dos es el error caro. El propio motivo del vuelco —«es lo más
rápido a lo inmediato»— dice que primero hay que llegar rápido a algo, y esta
decisión no está en ese camino.

**Disparador.** El primero de estos dos hechos que ocurra:

1. **Alguien pide una ficha en registro para chicos.** El usuario, un lector, o
   un ticket. En ese momento hay un caso concreto y deja de ser hipotético.
2. **Hay diez fichas publicadas en registro épico.** Con diez, ya se sabe cuánto
   cuesta escribir una, cómo se ve en pantalla y si el formato aguanta — que es
   justamente la información que hoy falta para elegir la forma.

En cualquiera de los dos casos, el ADR se escribe **antes** de redactar la
primera ficha para chicos, no durante.

**Regla interina.** La del **ADR 0013**, que es citable y verificable, más dos de
prosa:

1. **Se escribe una sola versión de cada texto, en registro épico**, con las
   reglas de la skill `voz-narrativa`.
2. **No se escribe prosa intermedia.** Un texto que intente servirle a las dos
   audiencias no le sirve a ninguna. Si un párrafo parece «más accesible», es
   señal de que se está bajando el registro, no de que se esté anticipando la
   versión para chicos.
3. **Las prohibiciones interinas del ADR 0013**: ninguna columna `registro`,
   ninguna segunda fila ni segundo slug, ningún campo `*Chicos` en el descriptor
   y ningún registro en la ruta. Preparar el terreno para una forma que todavía
   no se eligió es elegirla en silencio.

---

## 4. El contrato del módulo `aprendizaje`

**Qué está pendiente.** ¿Cuál es la interfaz del módulo `aprendizaje` (ADR
0002): qué funciones expone, con qué firmas, y qué le devuelve a la capa web
para una **tarjeta** de repaso y para una pregunta de **quiz**?

**Por qué no se decide hoy.** Porque el módulo no existe, y la información que
haría falta para diseñarlo aparece recién al arrancar la rebanada. Lo que es de
producto ya lo cerró el [ADR 0031](adr/0031-alcance-del-mvp.md): las tarjetas y
el quiz **se generan** desde el catálogo, no se curan a mano; hay **un solo
mazo**, y en el MVP **no se guarda nada** de una respuesta. Falta la interfaz.

Esta entrada es también el destino de las preguntas de la nota #92 (cómo se arma
el mazo de repaso, dónde se registra la respuesta, qué contrato cruza la
costura), que se cerró como duplicada de esta y de la §2
(`decisiones-menores.md` §3).

Hay además un motivo específico para escribir esta entrada, y es el que la hace
necesaria: **tres archivos de la capa web ya declaran anticipar esa firma**.
`src/app/tarjetas/tarjetas-repaso.datos.ts`,
`src/app/quiz/quiz-pregunta.datos.ts` y
`src/app/quiz/resultado/resultado-quiz.datos.ts` (este último, también para
`progreso`) dicen en su encabezado que su función mock anticipa la firma de la
consulta real que algún día va a vivir en el módulo. Nadie aprobó esa firma: el módulo no tiene dueño
asignado todavía y el `backend-specialist` no la revisó. Es exactamente la
decisión que se toma sola por acumulación —la fija el primero que escribe
código que la roza— que este archivo existe para evitar.

**Disparador.** El arranque de la rebanada de **aprendizaje**. El contrato se
diseña ahí, con el `backend-specialist`, y si merece un ADR se escribe **antes**
de la primera función del módulo, no durante.

**Regla interina.** **Los mocks no son contrato.** Cuando llegue el módulo se
diseña desde cero, mirando el problema y no los archivos de la capa web; si
la firma que sale es distinta, la que se cambia es la de las pantallas. Mientras
tanto, ningún archivo nuevo puede citar a `obtenerMazoDeRepaso` ni a
`obtenerQuizMock` como si fueran la interfaz del módulo, y un `*.datos.ts` nuevo
que anticipe una firma tiene que decir en su encabezado que es simulada.

**Encuadre para el arranque.** Las preguntas que hay que cerrar antes de escribir
código. Las marcadas «producto» **ya las decidió el CTO** (ADR 0031). El resto de
la columna derecha es **recomendación del `super-architect`, no decisión**: el
contrato lo diseña el `backend-specialist` al arrancar.

| Pregunta | Recomendación |
| -------- | ------------- |
| ¿De qué campos sale una pregunta? | De `anioDeNacimiento`, `anioDeMuerte` y `resumen` (de quién habla). `nombreCompleto` contiene la respuesta. `contexto` y `semblanza` son prosa libre: sacarles una pregunta es redactarla. La imagen, no por ahora: la de Belgrano es provisoria |
| ¿Qué pasa si falta un dato? | No se genera esa pregunta. `anioDeMuerte` es opcional |
| ¿El `resumen` puede delatar la respuesta? | Hoy ninguno de los cuatro nombra a su prócer, pero nada lo garantiza. El módulo descarta el que contenga el `nombre` de su entidad. Ojo: el de San Martín y el de Güemes dicen el año de su muerte, así que no sirven de pista para esa pregunta |
| ¿De dónde salen los distractores? | De otras entidades del mismo tipo (`CONTEXT.md`), sin valores repetidos ni iguales al correcto. Con cuatro opciones hacen falta cuatro entidades con el dato; si no alcanzan, la pregunta no se genera |
| ¿Cuántas preguntas tiene una partida? (producto) | Hasta diez, y menos si no alcanzan. Cinco próceres dan quince como máximo: tres por ficha |
| ¿Cómo se arma un mazo? (producto) | Uno solo, con todas las fichas publicadas. Mazos por tipo, cuando haya un segundo tipo |
| ¿La tarjeta sigue siendo de verdadero o falso, como la pantalla actual? (producto) | Sí: la afirmación falsa se arma con el dato de otro prócer. El dorso tiene que mostrar el dato correcto, que hoy no muestra |
| ¿Y la pista y la explicación del mock del quiz? | Salen: ningún campo las sostiene. Tras responder, el dato correcto y el enlace a la ficha |
| ¿De dónde lee el módulo? | De la interfaz de `catalogo` (`listarPorTipo`), nunca de la tabla `entidad` ni de `contenido/` |
| ¿Dónde está el azar? | Fuera de la generación, que es determinista y se prueba sin sorteos. Si se sorteara al prerenderizar, el orden quedaría congelado en el build (ADR 0016, Regla 5) |
| ¿Quién corrige y dónde vive la partida? | La respuesta correcta viaja con la pregunta y la partida vive en la memoria de la pestaña. No hay competencia ni nada guardado que proteger, y evita una Server Action |

---

## 5. El puerto de salida del módulo `catalogo`

**Qué está pendiente.** ¿Debería `catalogo` declarar una interfaz de
persistencia que Drizzle implemente por detrás —el puerto de salida que el ADR
0016 dejó explícitamente afuera de su alcance—, o seguir importando `db`
directo como hace hoy?

**Por qué no se decide hoy.** El ADR 0018 resolvió esta pregunta por ahora:
**se pospone**. Hoy hay una sola tabla (`entidad`), un solo motor
(PostgreSQL/Drizzle) y ningún segundo adaptador de persistencia a la vista. Una
interfaz con una sola implementación real es la capa vacía que el propio
ADR 0016 advirtió que hay que evitar, y el beneficio concreto que se nombra a
favor —probar el módulo sin Postgres levantado— no está doliendo: las pruebas
de `catalogo.test.ts` corren rápido contra Docker, que ya es un prerrequisito
del flujo de desarrollo, y no existe todavía un pipeline de CI que se
beneficie de evitarlo.

**Disparador.** El primero de estos hechos que ocurra:

1. **Aparece un segundo adaptador de persistencia real** para algún módulo del
   catálogo —otro motor, una réplica, un caché delante de Postgres— y no uno
   hipotético.
2. **Aparece un pipeline de CI** y levantar Postgres ahí resulta costoso o
   inestable de forma medida, no supuesta.
3. **El tiempo de las pruebas del módulo se vuelve doloroso de forma medible**
   a medida que `catalogo` (u otro módulo) crece en funciones y pruebas.

En cualquiera de los tres casos, el ADR que reabra la pregunta se escribe
**antes** de introducir el puerto, no durante, y puede resolver que la interfaz
se agregue solo al módulo afectado, no a los cinco por igual.

**Regla interina.** `catalogo.ts` sigue con Drizzle directo (ver ADR 0018). Un
módulo nuevo (`moderacion`, `aprendizaje`, `progreso`) que se diseñe mientras
esta entrada siga abierta hace lo mismo: importa `db` directo, sin anticipar
una interfaz de persistencia por si acaso. `identidad` ya lo hace así, a través
del adaptador de Drizzle de Better Auth (ADR 0019).

## 6. Proveedor de envío de correo, para verificar email y recuperar contraseña

**Qué está pendiente.** ¿Con qué proveedor se envía el correo saliente que
necesitan la verificación de email y la recuperación de contraseña del módulo
`identidad` (ADR 0019), y con qué configuración?

**Por qué no se decide hoy.** El ADR 0019 dejó las dos funcionalidades
explícitamente fuera de la primera rebanada de `identidad`: ninguna de las dos
tiene un caso de uso presente —cero usuarios reales todavía— y las dos
necesitan una pieza que hoy no existe en el stack en absoluto, un proveedor de
envío de correo (Resend, Postmark, SES, u otro), con su propia cuenta,
credenciales y configuración de dominio. Elegir uno ahora, sin un flujo
concreto que lo use, sería exactamente la infraestructura anticipada que el
principio de arquitectura del proyecto prohíbe.

**Disparador.** El primero de estos hechos que ocurra:

1. Se pide recuperación de contraseña como funcionalidad (`sendResetPassword`
   de Better Auth deja de ser un callback sin implementar).
2. Se pide requerir email verificado antes de dejar entrar a un usuario
   (`requireEmailVerification` pasa de `false` a `true` en la configuración de
   `identidad`).
3. Aparece cualquier otra necesidad de enviarle correo a un usuario —una
   notificación de moderación, por ejemplo— que independientemente ya
   obligaría a elegir un proveedor.

**Regla interina.** `emailAndPassword.requireEmailVerification` queda en
`false` y no se implementa `sendResetPassword`. Un usuario que pierde su
contraseña no tiene, hoy, forma de recuperarla sin intervención manual del
usuario del proyecto contra la base. Es la deuda técnica que el ADR 0019 ya
declaró aceptada.

## 7. Dividir el backend en más de un agente

**Qué está pendiente.** ¿Conviene partir al `backend-specialist` —hoy dueño de
los cinco módulos— en más agentes: uno por módulo, o uno por función
transversal (autorización, validación, auditoría de límites)?

**Por qué no se decide hoy.** El arquitecto y el `backend-specialist` lo
revisaron juntos a pedido del usuario, que buscaba repartir mejor el trabajo y
reducir la carga de contexto de un solo agente. Conclusión: **no todavía**. Se
probaron tres líneas de corte y las tres fallan, cada una por una razón
distinta:

- **Por módulo** (un agente por `catalogo`, `moderacion`, `aprendizaje`,
  `progreso`, `identidad`): hoy `catalogo` es el único módulo con una rebanada
  entregada, `identidad` está implementado (ADR 0019) y los otros tres todavía
  no existen en código; `moderacion` es fase posterior. Los módulos están acoplados por el mismo descriptor (ADR 0001):
  `aprendizaje` lee entidades de `catalogo` para sus distractores, y
  `moderacion` va a escribir entidades que `catalogo` lee. La mayoría de las
  rebanadas tempranas cruzan más de un módulo, así que partir convierte un
  cambio que hoy resuelve un solo agente en coordinación entre dos por mensaje:
  el costo que el ADR 0002 usó para descartar microservicios («separar en
  procesos no crea buenos límites: solo los vuelve caros de cruzar»), aplicado
  a agentes en vez de procesos.
- **Un auditor de límites entre módulos**, análogo al `ui-reviewer`: sobra,
  porque la invariante que auditaría —la capa web no toca la base— **ya la hace
  cumplir el compilador** vía `server-only` (ADR 0002, Consecuencias). El
  `ui-reviewer` existe porque la accesibilidad no es verificable por `tsc`; esta
  invariante sí.
- **Un agente de autorización o de validación**, separado del módulo:
  contradice el ADR 0002 en su propio motivo, que pide la autorización **inline,
  en el punto de acceso a datos de cada función**, no en una capa. Un agente
  definido como «autorización» tiene el incentivo de extraer una abstracción
  reusable (`canX()`, un middleware) para tener algo propio, que es la capa que
  el ADR pide evitar. Con validación pasa lo mismo por el ADR 0001: el
  descriptor Zod ya es la fuente única; un dueño aparte repite ese conocimiento
  o queda de envoltorio de `.parse()`.

Tampoco hace falta para repartir contexto: el `delivery-specialist` invoca al
`backend-specialist` **un ticket por vez**, así que el contexto por invocación
ya está acotado al ticket, no a los cinco módulos. Y aunque se dividiera, no
habilitaría paralelismo: el reparto de un ticket a la vez existe para que el
diff se pueda separar en commits, y cambiarlo es una decisión de otro nivel,
no una división del `backend-specialist`.

**Disparador.** Que `identidad` deje de ser una porción más del dominio y pase
a ser una disciplina de la que dependen los otros módulos: el primer módulo
distinto de `identidad` que tenga que invocar la verificación de sesión o de rol
de `identidad` para autorizar una función suya (`progreso` atado a una cuenta,
`moderacion` con roles). El ADR 0019 ya cumplió la mitad del disparador original
—la fase de cuentas está aprobada—, pero dejó `identidad` **sin conectar** a
`progreso`: mientras nadie más la consuma, sigue siendo una porción y no una
disciplina. Es el mismo tipo de corte que separó al `brand-specialist` (una
disciplina que el resto consume) de construir pantallas, no un corte por
volumen de trabajo.

**Regla interina.** El `backend-specialist` sigue siendo dueño de los cinco
módulos. No se crea ningún agente de backend nuevo, ni por módulo ni transversal,
y la autorización sigue inline dentro de cada función del módulo.

---

## 8. El alcance del agente de testing previsto

**Qué está pendiente.** Cuando llegue el agente de testing, que ya está previsto
como quinto especialista del nivel 3 (ver `CLAUDE.md`), ¿escribe él las
pruebas, o cada dueño de área sigue escribiendo las de lo suyo y él las revisa?
Y en cualquiera de los dos casos, ¿qué herramientas y qué dobles puede traer al
proyecto?

**Por qué no se decide hoy.** El agente no existe, y las pocas pruebas que hay
las escribió el dueño de cada área sin fricción observable. Con ese volumen no
hay evidencia de cuál de las dos formas conviene. Lo que sí apareció en la
auditoría de agentes de septiembre de 2026 son tres límites que, si no se
escriben ahora, el agente podría cruzar sin darse cuenta el día que llegue.
Esos límites no deciden la pregunta de arriba: acotan cualquier respuesta.

**Disparador.** Se crea el archivo del agente de testing en `.claude/agents/`.
El ADR que lo define se escribe **antes** de crearlo, y nace con estos tres
límites. Si pretende cambiar alguno, lo tiene que justificar ahí mismo.

**Regla interina.** Cada especialista escribe las pruebas de su área, y el
`delivery-specialist` lista en su informe de cierre cada criterio de aceptación
del ticket: los verificados, con el comando o la prueba que los cubre, y los
que quedan «a ver por el CTO». A esto se suman tres límites que
también van a regir para el agente cuando llegue:

1. **Sin dobles de la base.** Las pruebas de los módulos corren contra
   PostgreSQL real en Docker. El ADR 0018 pospuso el puerto de salida
   apoyándose justamente en eso. Un doble en memoria de `db` reabriría el
   ADR 0018 por la puerta de atrás, sin su disparador (entrada 5).
2. **Sin Testing Library ni navegador.** No se agregan hasta que una pantalla
   concreta tenga un comportamiento que solo se pueda verificar así, y hoy
   ninguna lo tiene. Esa dependencia nueva pasa por la regla de la puerta del
   arquitecto, como cualquier otra.
3. **Las pruebas de la guarda del destino y de las migraciones siguen siendo
   del `database-specialist`**, porque verifican una invariante de la base
   (ADR 0023), no un comportamiento de producto.

---

## 9. Estrechar el parámetro de `listarPorTipo` al tipo del registro

**Qué está pendiente.** ¿`listarPorTipo` acepta solo los tipos del registro de
descriptores (`T extends Tipo`), de modo que `listarPorTipo("proser")` no
compile, o conserva la forma con `tipo: string` que devuelve `[]` sin consultar
la base?

**Por qué no se hace hoy.** La forma con `string` existe porque la portada
todavía enumera seis tipos (`SALA_TIPOS`) y solo `procer` tiene descriptor.
Estrecharla ahora rompería la portada. La forma estrecha es el estado final
deseado; el costo de la ancha es que un error de tipeo en un literal compila y
devuelve `[]` en silencio.

**Disparador.** La portada deja de enumerar tipos sin descriptor. **Ya tiene
ticket:** los capítulos se derivan de los tipos que existen
([ADR 0034](adr/0034-los-capitulos-se-derivan-del-tipo.md)), así que se cumple
cuando la portada migra (#265).

**Regla interina.** Se mantiene el segundo overload, documentado en
`catalogo.ts`. Ningún código nuevo lo usa fuera de la portada. Al dispararse:
ticket aparte que quita el overload `string` y agrega a `catalogo.test-d.ts` una
aserción de que `listarPorTipo("proser")` no compila (`@ts-expect-error`),
propuesta del `typescript-specialist`.

---

## 10. Dónde vive `Resultado` cuando llegue `moderacion`

**Qué está pendiente.** El tipo `Resultado` (`{ ok: true } | { ok: false } &
InfoError`, ADR 0026) hoy se declara y exporta desde `src/identidad/identidad.ts`
(línea 74). ¿Dónde debe vivir cuando un segundo módulo lo necesite: se queda en
`identidad` y el otro lo importa, o sube a un lugar compartido?

**Por qué no se decide hoy.** Un solo módulo lo usa. Moverlo ahora sería crear
un módulo compartido para un consumidor, sin saber qué forma pide el segundo.

**Disparador.** Cuando `moderacion` (u otro módulo) necesite devolver un
`Resultado`: el hecho es el primer `import` de ese tipo desde otro módulo o su
primera redeclaración.

**Regla interina.** `Resultado` se queda en `identidad.ts`. Ningún módulo lo
redeclara por su cuenta ni lo copia: si hace falta antes, se frena y se decide
acá.

---

## 11. `FichaCurada` ata `tipo` y `datos` solo cuando entre el segundo tipo

**Qué está pendiente.** `FichaCurada` (`src/catalogo/importacion/contenido.mts`,
líneas 50-56) declara `tipo: Tipo` y `datos: Datos` por separado, sin que el
tipo de uno determine el del otro. ¿Debe volverse una unión discriminada que
ate cada `tipo` con los `datos` de su descriptor?

**Por qué no se decide hoy.** Existe un solo tipo de entidad (`procer`): la
unión tendría una sola rama y el atado no previene ningún error real.

**Disparador.** Entra el segundo tipo de entidad al catálogo (un segundo
descriptor registrado).

**Regla interina.** Se mantiene la forma actual. La validación contra el
descriptor de su tipo, en la importación, es lo que hoy garantiza la
consistencia (ADR 0009). El diseño del tipo, si se ata, lo convoca al
`typescript-specialist`.

---

## 12. La animación del dorado brillante frente a WCAG 2.2.2 — resuelta

**Decidida en el [ADR 0028](adr/0028-dorado-brillante-solo-como-ornamento.md).**
El usuario eligió la animación finita: una sola pasada que dura menos de cinco
segundos, con todos sus consumidores arrancando a la vez, sin reinicio
automático y con `prefers-reduced-motion` intacto. Las condiciones completas
están en el §4 de ese ADR. La entrada queda solo como marcador, para no
renumerar.

---

## 13. «Naturaleza» o «Paisajes» como nombre de la sala — resuelta

**Quedó sin objeto con el
[ADR 0034](adr/0034-los-capitulos-se-derivan-del-tipo.md).** Las salas ya no
existen: el capítulo se llama **Geografía**. La entrada queda solo como marcador,
para no renumerar.

---

## 14. Qué tipos abren los otros cuatro capítulos

**Qué está pendiente.** Historia, Geografía, Arquitectura y Cultura no tienen
fichas (ADR 0034). ¿Qué **tipos** los van a llenar, y con qué campos? Los cinco
que enumeraba la portada (monumento, naturaleza, comida, fecha patria y animal)
eran nombres previstos: ninguno tiene descriptor, y dejan de ser una lista.

**Por qué no se decide hoy.** El MVP tiene un solo tipo, `procer` (ADR 0031). Los
campos de un tipo salen de escribir su primera ficha, y qué fichas entran lo
decide el CTO.

**Disparador.** El CTO pide la primera ficha de un capítulo que no es Próceres.

**Regla interina.** No se escribe ningún descriptor por adelantado ni se agrega el
capítulo a los **datos**. Un capítulo sin fichas se muestra como dice el ADR 0034.
