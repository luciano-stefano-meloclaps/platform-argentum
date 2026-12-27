# Plantilla del ticket de una ficha

La usa el `delivery-specialist` con `publicar-issues`. Se copia desde la línea y
se reemplaza lo que está entre `< >`.

- **Título:** `feat(contenido): la ficha de <nombre> en registro épico`
- **Etiquetas:** `tipo: feat`, `area: contenido`, `tamano: m` y la `prioridad:`
  que corresponda.

---

Bloqueada por: nada

Se trabaja con la skill `ficha-curada`: ahí están el orden, los responsables y
las dos aprobaciones del CTO.

## Qué tiene que quedar andando

Un visitante encuentra a **<nombre>** en el catálogo y puede leer su ficha, con
su retrato, su contexto y su semblanza.

## Lo propio de esta ficha

<Si toca un tema de la lista de `voz-narrativa` §7, cuál es. Lo que el CTO pidió
o descartó al elegirla. Si no hay nada, se borra esta sección.>

## Criterios de aceptación

- [ ] El dossier completo está publicado como comentario en este ticket.
- [ ] El CTO aprobó los hechos, el nombre completo, la imagen y sus derechos.
- [ ] Existe `contenido/<tipo>/<slug>.ts`, y su encabezado lista las fuentes por
      bloque de hechos.
- [ ] La imagen es de dominio público, y su crédito y su texto alternativo
      describen la que se ve.
- [ ] Ningún hecho de la prosa está fuera del dossier o de lo que aportó el CTO.
- [ ] La prosa pasa los once controles de `voz-narrativa` §10, y el contador de
      `ficha-curada` da «Todo en rango».
- [ ] La importación carga la ficha en la base local, y `pnpm typecheck`,
      `pnpm lint` y `pnpm test` pasan.
- [ ] El CTO aprobó el texto final.

## Fuera de alcance

- Publicarla en producción (`docs/runbooks/desplegar-datos.md`).
- Campos nuevos en el descriptor (ADR 0031).
