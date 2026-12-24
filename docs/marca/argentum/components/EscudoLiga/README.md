# EscudoLiga

Escudo Deco de la liga del usuario: hombros escalonados, un medio sol, el nombre de la liga entre dos filetes y de uno a cinco rombos que marcan el nivel.

- Props: `liga` ("hierro" | "cobre" | "plata" | "oro" | "litio"), `puntos` (texto del rango, debajo), `tamano` ("m" 96 px | "s" 36 px: solo escudo y rombos), `apagada` (liga todavía no alcanzada: contorno punteado).
- Escalera de ligas, de menor a mayor: Hierro (1 rombo), Cobre (2), Plata (3), Oro (4), Litio (5).
- Las ligas son fijas: no hay ascensos, descensos ni ranking entre usuarios; no lo muestres junto a otros usuarios.
- `s` para la barra superior y el dashboard; `m` para la pantalla de logros.
- Colores: el metal de cada liga (`liga-hierro`, `liga-cobre`, `liga-plata`, `oro`, `liga-litio`) con ornamento en `on-azul` (en Oro, `on-oro`). El contorno en `linea-fuerte` separa el escudo del fondo en los dos temas.
- Si `liga` falta o no es válida, se muestra Hierro, la primera.
