# El PR `development` → `main`

Abrirlo necesita el visto bueno del CTO. **Mergearlo y desplegar es siempre
suyo.** La decisión está en `docs/decisiones-menores.md` §7.

1. **Averiguá si hay conflictos**, sin tocar nada:
   ```bash
   rtk git fetch origin
   rtk git merge-tree --write-tree --name-only origin/main origin/development
   ```
2. **Sin conflictos:** `rtk gh pr create --base main --head development`, con el
   cuerpo de `publicar-pr` y los tickets que trae desde el último merge a `main`.
3. **Con conflictos, se reconcilia antes**, con ticket propio y rama
   `chore/<n>-reconcile-main` abierta desde `development`:
   - `rtk git merge origin/main` sobre esa rama, nunca hacia `main`.
   - Leé antes `docs/decisiones-menores.md` §7, «Cómo se resuelve»: los hooks van
     primero, y si `main` es el squash de un ancestro de `development`, gana
     `development` entero.
   - No resolvés vos. Convocá al dueño de cada archivo: módulos,
     `backend-specialist`; pantallas, `frontend-specialist`; esquema y
     migraciones, `database-specialist`; `docs/` y `CONTEXT.md`,
     `super-architect`; configuración y `docs/runbooks/`, `infra-specialist`.
     `.claude/hooks/` y `.claude/settings.json` son de la sesión principal.
   - Se conservan **los dos** lados. Si dicen cosas incompatibles es una
     decisión, no un conflicto: va al `super-architect`.
   - Árbol verde, commit con ticket y PR **contra `development`**. Se mergea con
     `--merge`, no con `--squash`: es lo que deja a `main` como ancestro.
4. Con `development` al día, volvé al paso 1.

Al abrir el PR a `main`, recordale al CTO que lo mergee **con merge commit, no
con squash**: un squash hace volver el conflicto.
