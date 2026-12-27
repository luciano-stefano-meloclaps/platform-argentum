# platform-argentum

Catálogo web sobre Argentina, con prosa épica de registro alto.

> **Estado.** La aplicación compila, corre contra PostgreSQL y está desplegada.
> Existen tres módulos: `catalogo`, con la tabla `entidad`, el registro de
> descriptores y la primera ficha curada (`contenido/procer/manuel-belgrano.ts`);
> `identidad`, con cuentas de email y contraseña o Google sobre Better Auth
> (ADR 0019); y `aprendizaje`, que genera el mazo de tarjetas desde el catálogo
> y todavía no genera el quiz (#268). `/catalogo`, `/catalogo/[slug]` y
> `/tarjetas` se sirven contra los módulos reales, y `/ingresar` y `/registrarse`
> contra `identidad`; el inicio de sesión en producción espera la configuración
> de sus variables (#123). **Todavía no existen** `moderacion` ni `progreso`. Las
> pantallas de `/quiz` y `/quiz/resultado` son presentación con datos simulados.
> La arquitectura y el stack están decididos en [`docs/adr/`](docs/adr/).

## Qué es

Un catálogo de contenido sobre Argentina —próceres, monumentos, animales,
comida, fechas patrias, eventos históricos— pensado para un lector de doce
años en adelante, que lo lea, lo entienda y lo repase jugando. La audiencia y
el registro épico de la prosa están decididos en
[ADR 0012](docs/adr/0012-audiencia-adulta-y-registro-epico.md); una versión
para chicos más chicos, en otra lengua y quizás otro diseño, está **pospuesta,
no cancelada** (ver
[`docs/decisiones-pendientes.md`](docs/decisiones-pendientes.md)).

La idea no es un enciclopedismo: es que el contenido se pueda **ver a simple
vista**, con una interfaz clara y sin fricción, y que arriba de ese catálogo
haya tarjetas de repaso y un juego de preguntas que refuercen lo leído.

El conjunto de tipos de contenido **no está cerrado a propósito**. Hoy son los
que están arriba; mañana pueden ser otros. Toda la arquitectura está diseñada
alrededor de ese hecho: agregar un tipo nuevo tiene que ser barato (ver
[ADR 0001](docs/adr/0001-modelo-de-entidad-unica-con-jsonb.md)).

## Alcance

### MVP

La definición completa, con la condición que dice cuándo está **terminado**, está
en el [ADR 0031](docs/adr/0031-alcance-del-mvp.md). En resumen:

- **Catálogo de lectura.** Listado y ficha, con cinco próceres publicados.
- **Tarjetas de repaso.** Con la respuesta del lado de atrás.
- **Quiz de preguntas.** Individual, con los aciertos de la partida al final.

Las tarjetas, las preguntas y sus opciones se generan a partir del propio
catálogo, no se redactan a mano. No hace falta cuenta y no se guarda progreso.

### Después del MVP

La etapa siguiente:

- **Cuentas.** El módulo ya existe (ADR 0019), pero ninguna pantalla exige
  sesión y el MVP no depende de él.
- **Progreso y panel de resultados.** Qué respondiste bien, qué mal, en qué
  temas fallás más.
- **Puntos y ligas.** Los puntos caen en una liga fija: Cobre, Plata, Oro o
  Litio, los metales del suelo argentino. **No se sube ni se baja de liga, y no
  se compite con nadie.** Es un incentivo, no un ranking.

**A quién se le atribuye el progreso de un visitante, y si se reconcilia con su
cuenta cuando se registra, es una decisión abierta a propósito**: la audiencia
arranca a los doce años (ADR 0012) y a esa edad se sigue siendo menor, así que
persistir un identificador por navegador es una decisión sobre datos de menores,
no un detalle de implementación. Está registrada, con su disparador y su regla
interina, en [`docs/decisiones-pendientes.md`](docs/decisiones-pendientes.md).

Más adelante:

- **Propuestas de la comunidad.** Los usuarios proponen altas, modificaciones y
  bajas de contenido; **nada se publica sin que un administrador lo apruebe.**
- **Roles.** `usuario`, `admin` y `superadmin`. Un visitante sin sesión no es un
  rol: es la ausencia de sesión.
- **Aplicación mobile.** Mencionada como posibilidad a largo plazo. La
  arquitectura la admite sin reescritura (ver
  [ADR 0002](docs/adr/0002-monolito-modular-un-solo-deploy.md)).

## Cómo está construido

Una sola aplicación *fullstack*, un solo deploy, organizada en cinco módulos:

| Módulo | De qué se ocupa |
| ------ | --------------- |
| `catalogo` | Entidades, tipos y sus fichas |
| `aprendizaje` | Tarjetas de repaso y quiz |
| `progreso` | Eventos de actividad, puntos, ligas, áreas flojas |
| `moderacion` | Propuestas de la comunidad y su aprobación |
| `identidad` | Cuentas, sesiones y roles |

**Regla de límite, vinculante:** la capa web no consulta la base de datos; le
pide al módulo. Toda verificación de permisos ocurre **dentro** del módulo,
nunca solo en la interfaz.

El catálogo se guarda en **una sola tabla** con un discriminador de tipo y una
columna `JSONB`. Los campos de cada tipo se definen en **descriptores en
código**, que son la fuente única para tipar la columna, validar la importación,
validar las propuestas, y renderizar el formulario y la ficha.

El **contenido curado se escribe en archivos versionados** en este repositorio y
un script lo importa a la base, que es lo que sirve la aplicación. Así el
contenido tiene historial, revisión y vuelta atrás, sin construir nada.

## Stack

| Capa | Tecnología |
| ---- | ---------- |
| Framework | Next.js 16 · React 19 · TypeScript |
| Estilos | Tailwind CSS v4 |
| Base de datos | PostgreSQL |
| Acceso a datos | Drizzle ORM |
| Validación | Zod |
| Tests | Vitest |
| Hosting | Vercel |
| Base gestionada | Neon |
| Autenticación | Better Auth ([ADR 0019](docs/adr/0019-modulo-identidad-con-better-auth.md)) |

El criterio de selección fue explícito: **lo mejor para el proyecto**, no lo más
conocido ni lo más novedoso. El razonamiento completo, con las alternativas que
se descartaron y por qué, está en
[ADR 0003](docs/adr/0003-stack-nextjs-postgresql.md).

## Puesta en marcha

**Requisitos:** Node 22 (fijado en `.nvmrc`), [pnpm](https://pnpm.io) y Docker.

```bash
git clone https://github.com/luciano-stefano-meloclaps/platform-argentum.git
cd platform-argentum
pnpm install

cp .env.example .env              # completar DATABASE_URL y DATABASE_URL_UNPOOLED
docker compose up -d              # PostgreSQL 18 local

pnpm db:migrate                   # aplica las migraciones
pnpm contenido:importar           # carga el contenido curado en la base local
pnpm dev                          # http://localhost:3000
```

Los valores de la base local salen de `docker-compose.yml`. El archivo es `.env`
—no `.env.local`—: es el que leen `pnpm db:ping` y `drizzle.config.ts`.

**Ojo:** en Next.js, `.env.local` pisa a `.env`. Si existe un `.env.local`, la
aplicación (`pnpm dev`, `pnpm build`) usa sus valores y no los de `.env`, aunque
`pnpm db:migrate` y `drizzle.config.ts` sigan leyendo `.env`. Si la aplicación y
las migraciones parecen apuntar a bases distintas, mirá primero si hay un
`.env.local` olvidado.

### Claude Code al clonar

0. **En Windows**, antes de clonar, activá el Modo de programador
   (Configuración → Sistema → Para programadores) y cloná con
   `git clone -c core.symlinks=true …`. Las skills de terceros de
   `.claude/skills/` son symlinks hacia `.agents/skills/`: si alguna aparece
   como un archivo de una línea con una ruta, no carga. Se versionan como
   symlinks; no se reemplazan por copias.
1. Corré `claude` en la raíz y aceptá el diálogo de confianza y el servidor MCP
   `context7` de `.mcp.json`.
2. *(Opcional)* Exportá `CONTEXT7_API_KEY` en tu shell o en
   `.claude/settings.local.json`. Nunca va en `.claude/settings.json` ni en
   `.mcp.json`.
3. El plugin `vercel@claude-plugins-official` está habilitado en
   `.claude/settings.json` a propósito, para todo el equipo. El de Neon es
   personal y va en `.claude/settings.local.json` (ADR 0021).

### Variables de identidad y entornos de Vercel

El módulo `identidad` (Better Auth, ADR 0019) necesita `BETTER_AUTH_SECRET`,
`BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`. Se leen en el
primer uso, no al compilar: `pnpm build` no las exige, pero la primera petición
que las necesite falla con un error que nombra la que falta. En Vercel se
cargan en los tres entornos (Production, Preview y Development), con
`BETTER_AUTH_SECRET` y `BETTER_AUTH_URL` distintos por entorno, y el URI de
redirección `<BETTER_AUTH_URL>/api/auth/callback/google` registrado en Google
Cloud Console por cada URL. El detalle, sin valores reales, está en
`.env.example`.

### Comandos

| Comando | Qué hace |
| ------- | -------- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Compila para producción |
| `pnpm typecheck` | `next typegen` y `tsc --noEmit` |
| `pnpm lint` | ESLint |
| `pnpm test` | Tests con Vitest |
| `pnpm db:ping` | Verifica que la base responda |
| `pnpm db:generate` | Genera migraciones a partir del esquema |
| `pnpm db:migrate` | Aplica las migraciones pendientes |
| `pnpm contenido:importar` | Importa `contenido/` a la base, validando cada ficha contra el descriptor de su tipo ([ADR 0004](docs/adr/0004-contenido-en-archivos-versionados.md)) |
| `pnpm desplegar:datos` | `db:migrate` y después `contenido:importar`. Contra una base que no sea local exige `DB_CONFIRMAR_DESTINO=<host>` ([ADR 0023](docs/adr/0023-bases-separadas-por-entorno-y-guarda-del-destino.md)); el procedimiento está en [`docs/runbooks/desplegar-datos.md`](docs/runbooks/desplegar-datos.md) |

Antes de dar por terminado un cambio: `pnpm typecheck && pnpm lint && pnpm test`.
Las pruebas de `catalogo` corren contra el PostgreSQL de Docker: sin
`docker compose up -d`, fallan con `ECONNREFUSED`.

## Cómo agregar contenido

El contenido vive en `contenido/<tipo>/<slug>.ts`: **un archivo TypeScript por
entidad**, tipado por el descriptor de su tipo
([ADR 0009](docs/adr/0009-formato-del-contenido-curado.md)). El directorio es el
**tipo** y el nombre del archivo es el **slug**. La prosa va entre comillas
dobles concatenadas con `+`: cada tramo termina con un espacio salvo el último
del campo, un párrafo nuevo es `"\n\n"` y la importación no normaliza nada
([ADR 0030](docs/adr/0030-la-prosa-curada-se-concatena-con-comillas-dobles.md)).

```ts
// contenido/procer/manuel-belgrano.ts
export default {
  nombre: "Manuel Belgrano",
  datos: {
    nombreCompleto: "Manuel José Joaquín del Corazón de Jesús Belgrano",
    anioDeNacimiento: 1770,
    anioDeMuerte: 1820,
    resumen:
      "Abogado, economista y militar porteño. Creó la bandera celeste y blanca " +
      "en 1812 y dedicó su vida y su fortuna a la independencia y a la escuela " +
      "pública.",
    semblanza:
      "Manuel Belgrano no fue un militar que aprendió a gobernar: fue un " +
      "sembrador obligado, contra su naturaleza y su fortuna, a defender " +
      "el surco con la espada. " +
      "\n\n" +
      "…",
    imagen: {
      textoAlternativo: "Retrato de Manuel Belgrano",
      credito: "Museo Histórico Nacional",
      licencia: "dominio-publico",
    },
  },
};
```

Se eligió TypeScript y no Markdown ni JSON por una razón concreta: **el error
aparece en el editor**, antes de correr nada. Las alternativas y sus trade-offs
están en el ADR 0009.

La imagen va en `public/contenido/<tipo>/<slug>.webp` y el archivo **no** declara
su ruta —se deriva del tipo y del slug—, pero sí su texto alternativo, su crédito
y su **licencia**, que es un conjunto cerrado: una imagen sin derechos declarados
no compila.

Se abre un *pull request*, se revisa y se aprueba. La importación **valida cada
ficha contra el descriptor de su tipo**: si no cumple el esquema, falla y el
contenido no entra.

## Cómo se trabaja

Por **rebanadas**: cada una es una funcionalidad completa —de los datos hasta la
pantalla— que termina desplegada y usable por sí sola. No se construye "todo el
backend" y después "todo el frontend".

Cada rebanada se corta en **tickets**, que son issues de este repositorio, y
**nada entra al historial sin un ticket que lo explique**. El trabajo lo hacen
agentes de Claude Code con roles y límites definidos en
[`CLAUDE.md`](CLAUDE.md).

El estado de cada ticket se sigue en el
[tablero del proyecto](https://github.com/users/luciano-stefano-meloclaps/projects/2)
(`Backlog`, `Listo`, `En curso`, `En revisión` y `Hecho`). Los tickets se
clasifican con etiquetas de tipo, área y prioridad; el esquema está en
[`docs/agents/issue-tracker.md`](docs/agents/issue-tracker.md).

El trabajo con ticket llega a la rama **`development`**: el
`delivery-specialist` pushea la rama de la rebanada, abre el *pull request*
contra `development` —nunca contra `main`— y lo mergea cuando las pruebas pasan y
otro agente revisó el cambio. No espera una aprobación por paso: el equipo avanza
solo e informa por tanda. El detalle está en
[`docs/agents/ciclo-de-trabajo.md`](docs/agents/ciclo-de-trabajo.md).

Mergear `development` a `main` y desplegar es **siempre del dueño del proyecto**.

## Documentación

| Ruta | Qué contiene |
| ---- | ------------ |
| [`CONTEXT.md`](CONTEXT.md) | Glosario del dominio: el vocabulario del proyecto |
| [`docs/adr/`](docs/adr/) | Decisiones arquitectónicas, con su contexto y sus alternativas |
| [`docs/decisiones-pendientes.md`](docs/decisiones-pendientes.md) | Lo que **todavía no** se decidió, con su disparador y su regla interina |
| [`docs/runbooks/`](docs/runbooks/) | Operación: entornos y bases, identidad en producción, migrar e importar en producción |
| [`docs/marca/system-argentum/`](docs/marca/system-argentum/) | El sistema de diseño **Argentum**, «La Biblia»: color, tipografía, adornos, componentes y modos claro y oscuro ([ADR 0033](docs/adr/0033-la-biblia-es-el-sistema-de-diseno.md)) |
| [`docs/marca/`](docs/marca/README.md) | La procedencia de esa copia y las versiones anteriores, superadas |
| [`docs/tickets-del-arranque.md`](docs/tickets-del-arranque.md) | El corte del arranque en diez cimientos, y su razonamiento |
| [`docs/agents/`](docs/agents/) | El ciclo de trabajo de los agentes, y la configuración del tracker de issues y de la documentación de dominio |
| [`.claude/skills/`](.claude/skills/) | Skills del proyecto: `convenciones-git`, `revision-de-ui`, `voz-narrativa`, `investigacion-historica` e `identidad-argentum` |
| [`CLAUDE.md`](CLAUDE.md) | Contexto del proyecto para Claude Code, y el equipo de agentes |

**Antes de proponer un cambio que contradiga una decisión registrada, leé el ADR
correspondiente.** Si la decisión cambia, se escribe un ADR nuevo que supersede
al anterior; el viejo no se edita.
