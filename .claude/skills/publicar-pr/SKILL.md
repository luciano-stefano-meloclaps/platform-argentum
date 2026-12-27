---
name: publicar-pr
description: Push, PR y merge de una rebanada contra development, con el permiso permanente del CTO, y cierre de los tickets. Usala cuando una rebanada ya está commiteada y revisada.
when_to_use: Cuando el delivery-specialist terminó el commit y toca publicarlo, o cuando hay que abrir el PR de development a main.
---

# Publicar: push, PR y merge

El push y el merge a `development` tienen permiso permanente del CTO
(`docs/agents/ciclo-de-trabajo.md`): no se pregunta, se cumplen las condiciones.
Hooks que ponen el límite: `bloquear-git-push.sh` y `limitar-gh.sh`. Nunca
`main`, nunca forzado, `--base development` siempre literal.

## 1. Push y PR

```bash
rtk git push -u origin <rama>
rtk gh pr create --base development --head <rama> \
  --title "tipo(alcance): mensaje breve" --body-file <archivo-fuera-del-repo>
```

Cuerpo, corto y con esta forma (sin `Closes` ni `Fixes`):

```markdown
## Qué trae
## Tickets
- #12 — <título>
## Criterios de aceptación
- Verificado con <comando>: <criterio>
- A ver por el CTO: <criterio>
## Revisión
- <quién revisó, y qué bloqueaba y se corrigió>
```

Mové la tarjeta a **`En revisión`** (`publicar-issues`, sección «Mover la
tarjeta»).

## 2. Antes de mergear

- Las condiciones de `ciclo-de-trabajo.md` están cumplidas.
- El PR no es de los que esperan al CTO: guardas y permisos, texto o imagen de
  una ficha, o borrado de datos.
- Las verificaciones del PR terminaron en verde y es mergeable:
  ```bash
  rtk gh pr checks <n> --watch
  rtk gh pr view <n> --json baseRefName,mergeable,mergeStateStatus
  ```

Si una verificación falla, no se mergea: vuelve al especialista con la salida.

## 3. Merge

```bash
rtk gh pr merge <n> --squash
```

Con `--merge` solo la reconciliación con `main` (`release-a-main.md`).

## 4. Cierre de tickets

Solo con el PR mergeado; se comprueba, no se supone:

```bash
rtk gh pr view <n> --json state,mergedAt
rtk gh issue close <t> --comment "Mergeado en development por el PR #<n>."
```

Un ticket con un criterio sin verificar y sin la marca «a ver por el CTO» sigue
abierto. Después, sacá `bloqueada` a los tickets que quedaron libres.

## Si algo te frena

Un permiso denegado no se rodea: dejá el PR abierto y reportalo. El resto del
ciclo sigue.
