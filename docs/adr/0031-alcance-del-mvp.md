# 0031 — Alcance del MVP y cuándo está terminado

- **Estado:** Aceptado
- **Fecha:** 2026-12-23
- **Decide:** el CTO; **redacta:** el `super-architect`

## Decisión

El CTO aprobó esta propuesta, textual:

> Propongo darlo por terminado con cinco próceres publicados, una sola pantalla
> de ficha, y tarjetas y quiz generados desde el catálogo, sin guardar progreso.
> Las ligas, el panel y las cuentas quedarían para la etapa siguiente.

**El MVP está terminado cuando un visitante, sin cuenta, puede comprobar todo
esto en producción** (`https://platform-argentum.vercel.app`):

1. `/catalogo` lista al menos cinco próceres, y la ficha de cada uno abre en
   `/catalogo/<slug>`.
2. Esa es la única pantalla de ficha: la maqueta `/ficha` ya no existe y ningún
   enlace apunta a ella.
3. En `/tarjetas`, cada tarjeta sale de una ficha publicada, y su respuesta
   coincide con lo que esa ficha dice.
4. En `/quiz` se juega una partida de principio a fin. Las preguntas y sus
   opciones salen de fichas publicadas, y el resultado muestra los aciertos de
   esa partida.
5. Nada de lo respondido se guarda: al recargar, se empieza de cero. Ninguna
   pantalla muestra puntos, liga ni panel de progreso.

Las cinco se cumplen juntas. Que algo funcione en local o en `preview` no cuenta.

El CTO confirmó además, el mismo día:

- **Una ficha con imagen provisoria no cuenta como publicada** (hoy, la de
  Belgrano: #245).
- **La portada no muestra cifras inventadas.** Mientras las haya, el MVP no está
  terminado.
- **«Ingresar» se oculta de la navegación** hasta la etapa siguiente, junto con
  la consulta de sesión que hace el navegador.
- **Las tarjetas son de verdadero o falso**, con el dato correcto en el dorso, y
  hay un solo mazo. **Una partida tiene hasta diez preguntas.**
- **La ficha no suma campos al descriptor.** El epíteto, los lugares, las
  batallas y las fichas relacionadas de la maqueta quedan fuera del MVP (#102).

## Contexto

Ningún documento decía cuándo el MVP estaba terminado. El `README.md` incluía
progreso, puntos y ligas, y pedía el catálogo «para todos los tipos», cuando
existe un solo descriptor, `procer`.

Al 2026-12-23 hay cuatro fichas curadas en `contenido/procer/` y una sola
publicada, la de Belgrano. `/ficha`, `/tarjetas`, `/quiz` y `/quiz/resultado`
muestran datos simulados. Los módulos `aprendizaje` y `progreso` no existen.

## Problema

Sin una condición de cierre, cualquier trabajo parece parte del MVP, y no hay
con qué decidir qué se posterga.

## Alternativas consideradas

- **A. El alcance anterior:** todos los tipos, progreso, panel, puntos y ligas.
- **B. El recorte aprobado:** un tipo, y repaso y quiz sin guardar nada.
- **C. Solo el catálogo de lectura:** sin tarjetas ni quiz.

## Trade-offs

| Alternativa | A favor | En contra | Costo de revertir |
| ----------- | ------- | --------- | ----------------- |
| A | Es el producto completo | Obliga a decidir antes a quién pertenece el progreso de un visitante, que toca datos de menores (`decisiones-pendientes.md` §2), y a escribir descriptores y fichas de más tipos | Alto: tablas y datos personales |
| B | Prueba la propuesta entera, leer y repasar, sin persistir nada | El lector no ve su avance entre visitas; con cinco fichas las preguntas se repiten pronto | Bajo: lo postergado se agrega |
| C | Lo más corto | No prueba el repaso, que es lo que distingue al producto | Bajo |

## Decisión elegida

La **B**.

| Etapa | Qué entra |
| ----- | --------- |
| MVP | Catálogo y ficha de `procer`, tarjetas y quiz generados desde el catálogo |
| Siguiente | Cuentas, progreso, puntos, ligas y panel |
| Posterior, como ya estaba | Propuestas de la comunidad, roles, aplicación mobile |

Dos aclaraciones de alcance:

- **Los puntos van con el progreso.** Son la suma de los eventos (`CONTEXT.md`),
  y sin eventos guardados no hay puntos. Los aciertos de una partida no son
  puntos: se cuentan en la memoria de la pestaña.
- **Las cuentas salen del MVP; el módulo `identidad` no se revierte.** El
  ADR 0019 y el ADR 0020 siguen vigentes. Lo que cambia es la prioridad: su
  puesta en producción (#123) no condiciona el cierre del MVP. La navegación
  vuelve a mostrar la sesión, como fija el ADR 0020, cuando entren las cuentas.

## Motivo

La B es la versión más chica que todavía prueba la idea: leer una ficha y
repasarla jugando. Lo que deja afuera es lo que exige persistir datos de
personas, y ese es el tramo caro de revertir.

Generar las preguntas, en lugar de curarlas a mano, evita una segunda redacción
con sus propios hechos para verificar. Ya era la definición de **distractor** en
`CONTEXT.md`. El contrato del módulo sigue abierto (`decisiones-pendientes.md`
§4).

## Consecuencias

**Aceptamos:**
- Preguntas limitadas a los campos estructurados del descriptor, y repetidas
  mientras haya pocas fichas.
- Cinco salas de la portada siguen vacías.
- Código de identidad entregado que el MVP no usa.

**Obtenemos:**
- Una condición de cierre que cualquiera puede verificar con un navegador.
- `aprendizaje` puede arrancar sin esperar la decisión sobre el progreso.

**Qué no cubre esta decisión.** Quién es el quinto prócer y qué imagen lleva la
ficha de Belgrano: las dos elecciones son del CTO. El orden del trabajo vive en
los tickets.

**Lectura de los ADR anteriores.** El 0002, el 0004 y el 0009 describen en su
contexto un MVP más grande (panel de progreso, unas sesenta fichas). Era el
estado de entonces: sus decisiones no cambian, y el alcance vigente es este.

**Revisar si:**
- El MVP se cumple: se define la etapa siguiente, empezando por
  `decisiones-pendientes.md` §2.
- Con las cinco fichas publicadas, las preguntas generadas resultan pobres o
  confusas para el lector.
