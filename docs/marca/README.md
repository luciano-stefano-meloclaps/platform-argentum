# La identidad visual de Argentum

| Ruta | Qué es |
| ---- | ------ |
| [`system-argentum/`](system-argentum/) | **El sistema vigente**, «La Biblia» ([ADR 0035](../adr/0035-el-dorado-se-gana-y-la-firma-es-el-chaflan.md) y [0033](../adr/0033-la-biblia-es-el-sistema-de-diseno.md)). Copia textual del diseño del CTO |
| [`argentum/`](argentum/README.md) | El sistema del [ADR 0032](../adr/0032-el-sistema-de-diseno-argentum-es-la-fuente.md), superado. Solo historia |
| [`sistema-de-diseno.md`](sistema-de-diseno.md) | v1.0, superada. Solo historia |
| [`sistema-de-diseno-v2.md`](sistema-de-diseno-v2.md) | v2, superada. Solo historia |

## La copia de `system-argentum/`

- **Origen:** el diseño «System Argentum» del CTO, copiado el 2026-12-24 y
  vuelto a traer el 2026-12-27 (#301). Es privado y no se enlaza: el repositorio
  es público.
- **Qué trae:** los valores de los dos modos (`argentum-tema.css`), la guía
  (`biblia.html`), las piezas armadas (`componentes.html`) y los dos soles
  (`sol-de-mayo.svg` y `sol-de-mayo-chico.svg`, el de menos de 120px).
- **Qué no trae:** `support.js`, el programa que arma las dos páginas. Sin él no
  se ven como en el diseño: se leen como código. Tampoco las pantallas, que se le
  piden a la sesión principal, ni las hojas «Botones» y «Marcos», que son muestras
  para elegir. La de marcos ya está resuelta: ganó el chaflán. La de botones sigue
  abierta ([`decisiones-pendientes.md`](../decisiones-pendientes.md) §15). Lo que el
  CTO elige llega por la Biblia, y ahí se copia.

**No se edita a mano.** Si el diseño cambia, se reemplaza la copia entera y se
actualiza la fecha de acá. Una corrección del proyecto va en un ADR, y una
extensión, en la skill `identidad-argentum`.

## La copia de `argentum/`, superada

- **Origen:** <https://claude.ai/artifact/H2aQFubZLtNdoagwmL5dmd>
- **Versión copiada:** `1798074541-b724`, el 2026-12-23.
- **Qué trae:** la guía (`README.md`), los valores (`tokens.json`), la guía de
  cada componente (`components/<Nombre>/README.md`) y su hoja de estilos
  (`components/bundle.css`), que se usa como especificación.
- **Qué no trae:** `tokens.css`, porque está atrasado respecto de `tokens.json`;
  `bundle.js` y `index.d.ts`, porque el bundle no se importa; y las vistas
  previas. La guía nombra algunos de esos archivos: están en el artifact.

Queda como estaba: ya no se actualiza.
