# Documentación del dominio

Cómo tienen que leer las skills de ingeniería la documentación de dominio de este
repositorio antes de explorar el código.

**Disposición: single-context.** Un solo `CONTEXT.md` en la raíz y un solo
`docs/adr/`. No es un monorepo y no hay `CONTEXT-MAP.md`.

## Antes de explorar, leé esto

- [`CONTEXT.md`](../../CONTEXT.md) en la raíz — el glosario del dominio.
- [`docs/adr/`](../adr/) — las decisiones que tocan el área en la que vas a
  trabajar. Empezá por el [índice](../adr/README.md).
- [`docs/marca/system-argentum/`](../marca/README.md) — el sistema de diseño, «La
  Biblia», si vas a tocar algo que se ve. Lo adopta el
  [ADR 0033](../adr/0033-la-biblia-es-el-sistema-de-diseno.md), que gana donde no
  coincidan. `docs/marca/argentum/` y los documentos v1 y v2 están superados.

Los dos existen y están escritos. No es un repositorio donde haya que
"proceder en silencio" ante su ausencia: acá están, y **no leerlos es un error**.

## Estructura

```
/
├── CONTEXT.md          ← glosario del dominio
├── contenido/          ← el contenido curado, una ficha por archivo (ADR 0009)
├── docs/
│   ├── adr/            ← decisiones arquitectónicas (índice en adr/README.md)
│   ├── decisiones-pendientes.md ← lo que todavía no se decidió
│   ├── marca/          ← la identidad visual Argentum
│   ├── runbooks/       ← operación de entornos, bases y despliegue
│   └── agents/         ← este archivo y el del tracker
└── src/                ← el código: los módulos `catalogo` e `identidad`,
                          la base (`db/`) y la capa web (`app/`)
```

## Usá el vocabulario del glosario

Cuando tu salida nombre un concepto del dominio —el título de un ticket, una
propuesta de refactor, el nombre de un test— usá **el término exacto** de
`CONTEXT.md`, no un sinónimo. El glosario lista explícitamente las palabras a
evitar para cada concepto, y esa lista está ahí porque alguien ya se equivocó.

Casos que se confunden seguido en este proyecto:

- **Ficha** es la página de una entidad. **Tarjeta** es la unidad de repaso. No
  son intercambiables.
- **Importación** lleva contenido curado a la base. **Migración** es un cambio de
  esquema. Nunca se usa "migración" para el contenido.
- **Rebanada** atraviesa todas las capas y queda usable. **Cimiento** no, porque
  todavía no hay capas.
- Las **ligas** son **Hierro, Cobre, Plata, Oro y Litio**. No son emblemas, no
  son niveles y ya no hay una de bronce.
- **Capítulo** es el tema bajo el que el lector encuentra una entidad; **tipo**,
  la clase que define sus campos. Las **salas** ya no existen (ADR 0034).
- La ficha «como una figurita» del sistema de diseño es la **lámina**, y su
  flashcard, la **tarjeta**. En el código van los nombres del glosario.

Si el concepto que necesitás no está en el glosario, es una señal: o estás
inventando lenguaje que el proyecto no usa —reconsideralo— o hay un hueco real, y
entonces se anota para `domain-modeling`.

## Precedencia

Está declarada en [`CLAUDE.md`](../../CLAUDE.md) y **manda sobre cualquier guía
externa**, incluidas las skills de `.agents/skills/`:

1. Los ADR de `docs/adr/` y el vocabulario de `CONTEXT.md`.
2. El principio de arquitectura de `CLAUDE.md`.
3. Las skills externas.

## Marcá los conflictos con un ADR

Si tu salida contradice un ADR existente, **decilo explícitamente** en lugar de
pasarle por encima en silencio:

> _Contradice el ADR 0005 (acceso a datos con Drizzle), pero vale la pena
> reabrirlo porque…_

Un ADR aprobado no se edita para cambiar la decisión: se escribe uno nuevo que lo
supersede.
