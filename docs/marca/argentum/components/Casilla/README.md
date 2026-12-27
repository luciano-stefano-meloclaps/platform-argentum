# Casilla

Casilla de verificación (varias opciones) o radio (una sola), con su texto y una ayuda opcional.

- Props: `tipo` ("checkbox" por defecto | "radio"), `children` (el texto), `ayuda` (línea chica debajo), más props del `<input>` (`checked`, `defaultChecked`, `onChange`, `name`, `disabled`).
- **Casilla**: cuadrado de 20px con borde `linea-fuerte`; marcada, relleno `azul` con un tilde `on-azul`.
- **Radio**: círculo de 20px; marcado, borde y punto en `azul-texto`.
- Toda la fila se puede tocar (el `<label>` envuelve el control). En grupo usá la clase `ag-opciones` (gap `espacio-3`).
- Para activar o desactivar algo al instante (sonido, modo oscuro) usá `Interruptor`.
