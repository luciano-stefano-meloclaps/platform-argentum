---
name: ficha-curada
description: El recorrido completo para sumar una ficha curada al catálogo — quién hace cada paso, en qué orden y las dos aprobaciones del CTO. Usala al empezar, retomar o cerrar una ficha, o al publicar su ticket.
when_to_use: Cuando el CTO elige una entidad nueva para el catálogo, cuando el próximo ticket es una ficha, cuando se corrige la prosa o la imagen de una que ya existe, o cuando no está claro qué falta para cerrarla.
---

# Sumar una ficha curada

Esta skill es **el orden**. Las reglas de cada paso viven en su fuente y acá solo
se nombran: si algo difiere, gana la fuente.

Una ficha tiene dos puertas que solo abre el CTO: **los hechos y la imagen**,
antes de escribir, y **el texto final**, antes de commitear. Entre una y otra el
equipo trabaja solo.

## Quién coordina

- El **orquestador** abre la rama, reparte y le lleva las dos aprobaciones al
  CTO. Es el único que habla con él.
- El **`backend-specialist`** es el dueño de `contenido/`: convoca al
  historiador y al narrador, y arma el archivo. En cada puerta termina su turno
  con lo que hay que aprobar, y el orquestador lo retoma con `SendMessage`.
- El **`delivery-specialist`** publica en el ticket, verifica, commitea y cierra.

Una ficha por ticket y por rama. Si el CTO no está para abrir una puerta, el
ticket lleva `espera: usuario` y se sigue con otro.

## El recorrido

| # | Paso | Quién | Está hecho cuando |
| - | ---- | ----- | ----------------- |
| 1 | Elegir la entidad | CTO | Dijo el nombre. Nadie lo elige por él |
| 2 | Publicar el ticket con [`ticket.md`](./ticket.md) y abrir la rama | delivery y orquestador | Existe el issue y la rama de `abrir-rama` |
| 3 | Dossier | historiador | Tiene las secciones de `investigacion-historica` §6 y lo que pide «El dossier», acá abajo |
| 4 | Publicar el dossier completo en el ticket | delivery | El comentario existe en GitHub |
| 5 | **Puerta 1: hechos e imagen** | CTO | Respondió los cuatro puntos, y quedaron en un comentario |
| 6 | Imagen y archivo de la ficha, sin prosa | backend | Ver «El archivo» |
| 7 | `contexto`, `semblanza` y `resumen` | narrador | Pasó los once controles de `voz-narrativa` §10 y el contador da «Todo en rango» |
| 8 | Importación local y árbol verde | backend | Ver «Verificar» |
| 9 | Cotejo de la prosa contra el dossier | delivery | Cada hecho tiene su entrada en el dossier, y ningún hueco se coló |
| 10 | **Puerta 2: el texto final** | CTO | Aprobó ese texto, y quedó en un comentario |
| 11 | Commit, PR y cierre | delivery | `commitear-con-ticket` y `publicar-pr` |

**El paso 4 va antes que la puerta 1.** El dossier vive solo en el informe del
historiador: si la sesión se corta, se pierde. Ya pasó con el de Belgrano.

**Publicar en producción no es parte de la ficha.** Es de
`docs/runbooks/desplegar-datos.md`.

## El dossier

Además de lo que pide `investigacion-historica`, trae:

- **Los campos del descriptor** (`src/catalogo/descriptores/<tipo>.ts`) que son
  hechos, cada uno con su fuente. Si el nombre completo tiene variantes, van
  todas, con una recomendada.
- **Dos o tres imágenes candidatas.** De cada una: enlace, autor o atribución,
  año, dónde se conserva y por qué es de **dominio público**, la única licencia
  que admite el catálogo (`docs/decisiones-menores.md` §8).
- **Lo que no se puede escribir**, con el motivo: cifras que se contradicen,
  anécdotas sin fuente, atribuciones falsas que circulan.
- **Si toca la lista de disputas** de `voz-narrativa` §7. Si parece disputado y
  no está en la lista, lo dice: ampliarla no es suyo.

## Puerta 1: qué se le pregunta al CTO

El orquestador lo pregunta en lenguaje de producto, con una recomendación en cada
punto. No le pega el dossier: le da el enlace al comentario.

1. ¿Aprobás los hechos? Se nombran solo los dudosos y los que contradicen algo
   que él aportó.
2. ¿Qué nombre completo va?
3. ¿Qué imagen va, y aprobás sus derechos?
4. ¿Qué episodios entran y cuáles no? Si hay una disputa, ¿qué lecturas reconoce
   el contrapunto?

Las respuestas van al ticket como comentario, con la fecha. El narrador no se
convoca antes.

## El archivo

El formato es el del ADR 0009 y el ADR 0030. El modelo es la ficha más reciente
de `contenido/<tipo>/`.

- **`contenido/<tipo>/<slug>.ts`**, tipado con `FichaDe<"<tipo>">`. El encabezado
  lista las fuentes por bloque de hechos (`docs/decisiones-menores.md` §9), lo
  aportado por el CTO y lo que la ficha deja afuera a propósito.
- **`public/contenido/<tipo>/<slug>.webp`**, bajada del enlace aprobado. Un
  archivo que ya estaba en esa ruta no se usa si su procedencia no figura en el
  dossier.
- **El crédito y el texto alternativo** se escriben mirando la imagen final. El
  crédito dice lo que la fuente sostiene: si es una atribución o un retrato
  póstumo, lo dice.
- **La lista esperada** de `src/catalogo/importacion/contenido-curado.test.ts`:
  se suma la ficha en orden alfabético de slug.
- **El recorte.** Si el marco de la ficha mutila el retrato, el
  `frontend-specialist` suma el slug a `RETRATOS_ENTEROS`, en
  `src/app/catalogo/[slug]/ficha.datos.ts`.

## Verificar

```bash
node .claude/skills/ficha-curada/contar.mjs contenido/<tipo>/<slug>.ts
rtk pnpm contenido:importar    # contra la base local, con Docker levantado
rtk pnpm typecheck && rtk pnpm lint && rtk pnpm test
```

El **contador** mide `voz-narrativa` §2: extensión, media, oración más larga y
cadencia. Es el único conteo que vale; nadie cuenta a mano. Muestra cada oración
con su largo, porque una abreviatura seguida de mayúscula la corta de más.

No mira si la prosa es buena ni si quedaron palabras pegadas entre dos tramos:
eso se lee.

## Puerta 2: qué se le muestra al CTO

El texto completo de los tres campos, tal como lo va a leer un visitante y sin
comillas ni `+`, más la imagen con su crédito. La pregunta es una: ¿aprobás el
texto?

**La aprobación vale para ese texto.** Si después cambia una palabra, se vuelve a
contar y se le muestra lo que cambió. En el ticket queda qué dijo y cuándo.

## Corregir una ficha que ya existe

Se entra por el paso que corresponda:

- **Cambia un hecho o la imagen:** desde el paso 3, solo sobre ese punto.
- **Cambia solo la prosa:** desde el paso 7.

Las dos puertas valen igual para lo que cambió.
