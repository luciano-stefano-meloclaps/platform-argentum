# La identidad visual de Argentum

| Ruta | Qué es |
| ---- | ------ |
| [`argentum/`](argentum/README.md) | **El sistema vigente** ([ADR 0032](../adr/0032-el-sistema-de-diseno-argentum-es-la-fuente.md)). Copia textual del artifact del CTO |
| [`sistema-de-diseno.md`](sistema-de-diseno.md) | v1.0, superada. Solo historia |
| [`sistema-de-diseno-v2.md`](sistema-de-diseno-v2.md) | v2, superada. Solo historia |

## La copia de `argentum/`

- **Origen:** <https://claude.ai/artifact/H2aQFubZLtNdoagwmL5dmd>
- **Versión copiada:** `1798074541-b724`, el 2026-12-23.
- **Qué trae:** la guía (`README.md`), los valores (`tokens.json`), la guía de
  cada componente (`components/<Nombre>/README.md`) y su hoja de estilos
  (`components/bundle.css`), que se usa como especificación.
- **Qué no trae:** `tokens.css`, porque está atrasado respecto de `tokens.json`;
  `bundle.js` y `index.d.ts`, porque el bundle no se importa; y las vistas
  previas. La guía nombra algunos de esos archivos: están en el artifact.

**No se edita a mano.** Si el artifact cambia, se reemplaza la copia entera y se
actualiza la versión de acá. Una corrección del proyecto va en un ADR, y una
extensión, en la skill `identidad-argentum`.
