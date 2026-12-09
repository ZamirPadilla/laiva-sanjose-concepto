# LAIVA San José — prototipo de upgrade

Prototipo en código del sitio de LAIVA San José by Tasman. Es un **upgrade, no un reinicio**: conserva el orden de secciones, el motor de reservas (Cloudbeds vía `/book`), la colección Tasman, los datos legales y los contactos del sitio actual. Encima añade una capa de marca construida desde el brandbook.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # export estático en /out (listo para Vercel o cualquier hosting estático)
```

Stack: Next.js 15 (App Router, export estático) · GSAP 3.13 (ScrollTrigger + SplitText) · Lenis · CSS Modules con design tokens.

## Qué viene del brandbook

| Elemento | Uso en el prototipo |
|---|---|
| Paleta San José (muestreada de los swatches; los HEX impresos en el PDF están mal) | Crema `#F1E9D4`, Verde noche `#111904`, Rosa `#F0AFAB`, Vino `#8E3B37`, Petróleo `#102930`, Cielo `#B4CEE5`, Salvia, Eucalipto |
| Magneta (títulos, sentence case) | Todos los titulares; el archivo se descargó del CDN del sitio actual y se sirve localmente |
| Homemade Apple (acento manuscrito, uso mínimo) | Etiquetas pequeñas sobre los titulares |
| Inter | Texto |
| Señalética octagonal con esquinas cortadas | Solo en la ventana del hero y en los botones (`.btn--oct`); tarjetas e imágenes van con esquinas rectas |
| Grabados botánicos | Fondos sutiles; cada habitación se empareja con la planta de su nombre |
| Ícono San José (cactus + X) | Preloader, marquee, header compacto |
| Grano de película / sellos | Overlay de grano; tarjetas de la colección con borde perforado y matasellos |

## Referencias aplicadas

- **White Desert (principal):** palabra gigante en el hero, ventana que se pliega al hacer scroll, palabras que flanquean la imagen, statements editoriales, carrusel de paneles que se expanden (experiencias), tab lateral vertical para reservar y wordmark gigante en el footer.
- **Mont Rural:** índice fijo de restaurantes con foto que cambia al hacer scroll, card de concierge con WhatsApp y marquee de filas grandes.
- **Casa Tori:** preloader, marquee de palabras con imágenes y cards de habitación con specs y dos CTAs. Sin títulos en curva ni la pantalla de imágenes flotantes.
- **Vaishali:** tarjetas con foto limpia arriba y panel oscuro abajo, ícono de línea y divisor animado; las tarjetas se "reparten" al hacer scroll.
- **Red Dot:** etiqueta manuscrita sobre titulares serif.
- **MDS:** revelado de palabras ligado al scroll y titulares escalonados.

## Correcciones respecto al sitio actual

- H1 real, alt text en las imágenes, datos estructurados `Hotel` (schema.org) y metadata por página.
- Se quitaron las reseñas de otros hoteles (Ámina, Bahía Turquesa…); quedan solo las de Laiva.
- Se quitó el copy reutilizado de otros hoteles (p. ej. "garden reception among the vines" en bodas).
- Barra de reservas responsive: en móvil abre un bottom sheet, así ya no se desborda.
- "Cárdon" corregido a "Cardón".
- Horario de Ceniza: el sitio dice "1 PM – 1 PM" en /restaurants y "1 PM – 10 PM" en el home; se usó el segundo.
- Nueva página por habitación (`/rooms/[slug]`, 9 páginas), que antes no existía: hero con el nombre gigante, historia de la planta con su grabado, reserva inline, galería con visor (completa con áreas comunes cuando la habitación tiene pocas fotos), lo incluido en la estadía y otras habitaciones.
- Imágenes pesadas recomprimidas (p. ej. la foto del journal pasó de 1.3 MB a 260 KB) sin pérdida visible.
- Logos como sprites SVG en `/public/logos/` (se generaron desde los SVG del sitio actual); imágenes para compartir en `/public/og/`; `sitemap.xml` y `robots.txt` se generan en el build.

## Segunda ronda (auditoría)

Ver `AUDITORIA.md`: feedback de la primera revisión, hallazgos de la auditoría y cambios aplicados.

## Opción B: más cerca de White Desert

Hay dos versiones en el mismo proyecto para compararlas lado a lado:

| | Opción A | Opción B |
|---|---|---|
| URL | `/` y `/rooms/[slug]/` | `/b/` y `/b/rooms/[slug]/` |
| Código | `src/app/(a)/` + `src/components/home`, `room` | `src/app/b/` + `src/components/b/` |

El selector **Option A / B** (abajo a la izquierda; en teléfono, una pestaña en el borde derecho) cambia a la página equivalente de la otra opción. La B no se indexa (`noindex`) y su canonical apunta a la A.

**Qué es la B.** La misma información, fotos y datos que la A, pero montada sobre el sistema visual de White Desert, casi uno a uno:

| White Desert | Opción B |
|---|---|
| Fondo blanco, tinta azul marino | Papel `#FAF7F2`, tinta Petróleo `#102930` |
| Botones-caja rectangulares (radio 2px) en la barra superior | Stay / Dining / Discover a la izquierda, logo al centro, Concierge / Book a la derecha; cajas de vidrio sobre foto, cajas crema sobre papel |
| Menú lateral con pestañas y foto que cambia | Cajón izquierdo con pestañas (Stay, Dining, Discover) y foto de vista previa al pasar por cada enlace |
| Palabra gigante en Oswald sobre el video, que se disuelve en nubes | "SAN JOSÉ" en Inter Light gigante sobre el film; al hacer scroll sube una bruma cálida que desenfoca el video y deja la palabra en el papel |
| Statement en mayúsculas con sangría y nota manuscrita | Statement en Magneta mayúsculas con sangría, "Welcome to Laiva" en Homemade Apple y grabado de palma |
| "Our camps": foto que se expande y luego cards que cruzan | "Our rooms": el patio se expande a pantalla completa y las 9 habitaciones cruzan encima como cards (fijado con scroll) |
| Carrusel de viajes de paneles que se expanden | "Beyond the house": mismo carrusel de borde a borde |
| "CPT → WFR": ruta gigante y mapa dibujado | "SJD → CENTRO" sobre la foto aérea, ruta del aeropuerto a Laiva que se dibuja con el scroll y tarjeta de distancias |
| Bocetos a lápiz | Grabados botánicos del brandbook |
| Footer con columnas, tiles y wordmark gigante | Igual, con "Laiva San José" gigante y los logos de la colección |
| Pestaña lateral de reserva | "Book your stay +" vertical en rosa que abre un cajón con fechas, huéspedes y contacto directo |

**Diferencias de fondo con la A.**
- La A es más "Laiva": crema, verde noche, esquinas octagonales del manual, titulares Magneta en sentence case, marquee, más color por sección.
- La B es más sobria y editorial: casi todo sobre papel, tipografía en mayúsculas, una sola acción por bloque, fotos grandes a sangre y pocas texturas. La marca entra por la tinta Petróleo, el rosa de acento, Magneta, la letra manuscrita y los grabados.
- La B no usa esquinas recortadas, contadores, líneas de progreso, subrayados, indicador de scroll, coordenadas ni collages.
- La reserva en la B vive en un cajón (pestaña lateral y botón "Book"), no en una barra fija sobre el hero.

**Textos nuevos de la B** (además de los de la A): "Our tables", "Gather at Laiva", "Beyond the house", "To the heart of the old town" y la nota del rooftop. Son combinaciones del copy del sitio actual, sin datos nuevos. Las distancias de la tarjeta de llegada son las mismas aproximaciones de la A.

## Por validar con el hotel antes de publicar

- **Distancias:** "About twenty minutes by car" desde el aeropuerto SJD, "a short walk" al Gallery District y "around the corner" para la plaza. Son aproximadas.
- **Art Walk:** se indica "jueves por la tarde, de noviembre a junio" (dato público del Art Walk de San José del Cabo).
- **Textos editoriales nuevos:** statement del intro, descripción de bodas, card de concierge y "Four tables, one house". Mantienen el tono del manual, sin cifras inventadas.
- **Notas botánicas** de cada habitación: describen la planta real, no la habitación. La única especificación de habitación usada es la del sitio (1 recámara, 1 baño, 2 o 4 huéspedes).
- **Newsletter:** el formulario es visual (muestra el estado de "gracias"); falta conectarlo a la herramienta real.
- **Licencia de Magneta:** confirmar que permite servirla desde el nuevo dominio.
- **Fotos:** varias de experiencias y eventos son de stock o de Ámina en el sitio actual. Conviene reemplazarlas con fotografía propia de Laiva.
