# Tony's | Pizza, Pasta & Grill — sitio web

Sitio de una sola página para **Tony's · Pizza, Pasta & Grill** (Heredia, Costa Rica).
HTML, CSS y JavaScript puros: sin frameworks, sin dependencias, sin proceso de compilación.
Se publica subiendo la carpeta tal cual (Cloudflare Pages, Netlify, GitHub Pages o cualquier hosting).

---

## ⚠️ Antes de publicar (checklist)

Esta versión es una **demo de presentación**. Todo lo de abajo son datos de ejemplo
que hay que confirmar con el restaurante antes de poner el sitio en línea.

| # | Qué cambiar | Dónde |
|---|---|---|
| 1 | **Número de WhatsApp.** Reemplazar `50600000000` (10 veces en el HTML, 1 en el JS) | `index.html` y `js/app.js` (constante `WHATSAPP`) |
| 2 | **Teléfono.** Reemplazar `+50600000000` y `+506 0000-0000` | `index.html` |
| 3 | **Dirección exacta.** Hoy dice «Dirección exacta por confirmar» | `index.html` → sección `#visitanos` y el bloque JSON-LD |
| 4 | **Horario real.** Cambiar la tabla y el objeto `HORARIO` (deben coincidir) | `index.html` → `#visitanos`, `js/app.js`, y el JSON-LD |
| 5 | **Menú y precios.** Platos y precios son una propuesta; confirmar con el restaurante | `index.html` → sección `#carta` y el carrusel `#favoritas` |
| 6 | **Quitar `noindex`.** Borrar la línea `<meta name="robots" content="noindex, nofollow">` | `index.html` (está marcada con un comentario) |
| 7 | **Quitar el aviso de demo.** Borrar el `<p class="pie__demo">…</p>` | `index.html` → pie de página |
| 8 | **Logo oficial.** Pedir el archivo vectorial y reemplazar `favicon.svg` y el texto de la marca | `favicon.svg`, `index.html` |
| 9 | **Fotos en alta.** Las actuales se recortaron de Instagram (~1000 px). Pedir los originales | `img/` |
| 10 | **Dominio en Open Graph.** Poner la URL absoluta de la imagen `og:image` | `index.html` |

> Para cambiar el número de WhatsApp de una sola vez:
> `sed -i 's/50600000000/50688887777/g' index.html js/app.js`

---

## Estructura

```
tonys-pizza/
├── index.html        Toda la página (una sola, con anclas por sección)
├── tonys-pizza-demo.html   Todo en un archivo (para mostrar sin hosting)
├── css/estilos.css   Estilos + todo el movimiento al final del archivo
├── js/app.js         Pestañas, menú, horario, formulario de reserva
├── favicon.svg       Ícono de pestaña (provisional)
├── img/              9 fotos en WebP, ~700 KB en total
└── README.md
```

### Secciones

1. **Portada** — foto, marca, acción principal y estado «abierto ahora» en vivo
2. **Lo que más sale** — carrusel deslizable con 5 platos
3. **La carta** — 6 categorías con pestañas (33 platos con precios)
4. **Gelato** — sección propia
5. **La masa** — el oficio detrás de la pizza
6. **El lugar** — galería de 5 fotos
7. **Pedir** — WhatsApp, delivery, teléfono y retiro
8. **Reservar** — formulario que arma el mensaje de WhatsApp
9. **Visitanos** — dirección, horario (marca el día de hoy) y enlace a Google Maps
10. **Preguntas frecuentes** — 6 preguntas desplegables
11. **Pie** — redes, horario y aviso legal

---

## Lo que hace el JavaScript

Nada del contenido depende del JavaScript: **si falla, la página se ve y se usa completa.**

- **Pestañas de la carta** — cambian la categoría con un fundido suave
- **«Abierto ahora»** — calcula el estado desde el objeto `HORARIO` y se refresca cada minuto
- **Día de hoy** — se resalta en la tabla de horario
- **Formulario de reserva** — arma el mensaje y abre WhatsApp; no envía nada a ningún servidor
- **Menú del celular** — usa `popover` nativo (cierra con Escape o tocando afuera)

Toda la configuración editable está en las primeras 20 líneas de `js/app.js`.

---

## Movimiento

Aplicado con la skill `movimiento-web`. Presupuesto respetado: **un momento fuerte y tres apoyos.**

| Efecto | Dónde | Para qué |
|---|---|---|
| **Momento fuerte** · entrada escalonada + profundidad al bajar | Portada | Que la primera pantalla se sienta cuidada |
| Apoyo 1 · carrusel con foco (solo escala, sin fundido) | Lo que más sale | Guiar la vista al plato del centro |
| Apoyo 2 · fundido al cambiar categoría | Carta | Mostrar qué cambió |
| Apoyo 3 · aparece y late dos veces | Botón flotante de WhatsApp | Guiar a la acción principal |

Más la respuesta al tocar botones y tarjetas, el menú lateral y las preguntas (interfaz, no decoración).

**Reglas que cumple:**
- Solo se animan `translate`, `scale` y `opacity` — nunca `width`, `height` ni `margin`
- Todo el movimiento vive dentro de `@media (prefers-reduced-motion: no-preference)`;
  con «reducir movimiento» activado la página se ve **completa y quieta**
- Los efectos ligados al scroll van dentro de `@supports`: en navegadores viejos la página se ve normal
- La foto de portada se ve desde el primer instante (no arranca en opacidad 0, no afecta el LCP)
- Hover solo con `(hover: hover) and (pointer: fine)`, para que en celular no quede pegado
- Nada se mueve solo más de 5 s; nada parpadea

---

## Que no parezca hecha con IA

La página se revisó contra la lista de 19 señales que delatan una web generada
con IA, y se rehízo lo que fallaba.

| Señal | Qué se hizo |
|---|---|
| Flechas en los botones | Eliminadas, incluida la flecha de «bajá» de la portada |
| Puntitos entre palabras | Cero `·` en toda la página; se usan comas y frases normales |
| Abusar de los antetítulos | Se quitaron los nueve; cada sección arranca por su titular |
| Fondos color crema | La página pasó a dos tonos oscuros que alternan, como su Instagram |
| Una palabra en cursiva | Fuera las etiquetas `<em>` tipo «Clásico romano» |
| Iconos de destellos | Nunca los hubo |
| Todo metido en tarjetas | El carrusel, el formulario y la sección de pedidos dejaron de ser cajas |
| La palabra «silencioso» | No aparece |
| Secciones numeradas | No hay |
| Puntos verdes | Fuera el punto del encabezado y la píldora verde de «abierto» |
| Resplandores tras el hero | El gradiente radial se cambió por uno lineal |
| Fuente Instrument Serif | No se usa (Anton, Yellowtail e Inter) |
| Bordes izquierdos de color | No hay |
| Tres tarjetas con iconos | Se eliminaron las dos filas que había |
| Píldoras sobre el titular | Los botones pasaron de píldora a esquina recta (3 px) |
| La palabra «real» | No aparece |
| Estadísticas inventadas | Nunca se pusieron contadores |
| Frases de dos palabras | Fuera los pies de foto tipo «Para llevar» |
| Fundidos al hacer scroll | El carrusel enfoca solo con escala; no hay secciones que aparezcan al bajar |

Además, el texto se reescribió con la voz del propio restaurante, tomada de sus
publicaciones: «Viniste por la pizza. Te quedaste por el gelato», «La parte que
no siempre ves», «Las cajas cambiaron de dirección. Las ganas de pizza, no».

---

## Probado

Chrome 158 (Playwright), con y sin movimiento reducido:

- 390 px (celular) y 1280 px (escritorio), recorriendo toda la página
- Consola sin errores
- Pestañas, menú lateral, preguntas y estado del horario funcionando
- Parallax activo al bajar; con `prefers-reduced-motion: reduce` todo queda estático y visible

---

## Mostrarla sin publicarla

`tonys-pizza-demo.html` es la misma página con el CSS, el JavaScript y las nueve
fotos incrustados dentro del archivo (1,4 MB). Se abre con doble clic, funciona
sin conexión y se puede mandar por correo o WhatsApp. Sirve para enseñar la
propuesta sin tener que subirla a ningún lado.

Se regenera con el script del repositorio cada vez que cambie `index.html`.

---

## Publicar

No requiere compilación. Subir el contenido de esta carpeta a la raíz del sitio.

**Cloudflare Pages:** conectar el repositorio, dejar el comando de build vacío
y poner `tonys-pizza` como directorio de salida.

---

## Créditos

Fotografías del propio restaurante, tomadas de su Instagram público
[@tonys_pizza_cr](https://instagram.com/tonys_pizza_cr) y recortadas para el sitio.
Antes de publicar conviene pedirle los archivos originales en alta resolución.

Tipografías: Anton, Yellowtail e Inter (Google Fonts, licencia libre).

Desarrollo: **CHREED CO**.
