# LAIVA San José: auditoría y segunda ronda

Segunda ronda sobre el prototipo. Primero se resolvió punto por punto el feedback de la revisión. Después se auditó el sitio completo: revisión visual en 1440, 1024 y 375 px, prueba automática de texto cortado y desbordes, métricas del export estático y una revisión de código independiente (accesibilidad, SEO, rendimiento y robustez).

## 1. Feedback de la revisión

| Punto | Qué se hizo |
|---|---|
| Textos o elementos que se cortan (logo del header) | El logo completo ahora cuelga hacia abajo desde el borde del header, así que ya no se recorta. El script de recortes no encuentra texto cortado en 1440, 1024 ni 375 px. Lo único que detecta es el efecto de hover de los botones y el texto solo para lectores de pantalla, ambos a propósito. |
| La barra del booking engine se ve rara | Rediseñada como una sola pieza: campos sobre papel, separadores finos, botón vino integrado a toda la altura y sombra suave. En móvil son dos filas compactas (fechas, luego huéspedes + Search) que ya no tapan el título del hero; el calendario abre como bottom sheet. |
| Elementos "muy IA" | Se quitaron el indicador de scroll, las coordenadas, los guiones largos del copy (salvo dentro de las reseñas reales, que se citan tal cual), el globo "Discover" que seguía al cursor, todos los contadores (01–09, 07 / 09, Journal · 01, el contador del visor y el del menú), las barras de progreso y los subrayados animados de los enlaces. |
| Fotos de "Every corner feels like art" | El collage se sustituyó por una galería fija: una retícula de 3×3 fotos de la casa que, al hacer scroll, se abre hacia el patio central hasta ocupar toda la pantalla. Cierra con una placa de texto. En móvil queda como foto principal + tira deslizable. |
| Fotos de "Steps from the Art Walk" | Sin collage ni insignia giratoria: una sola foto panorámica con parallax suave y tres puntos cercanos descritos sin cifras. |
| El carrusel de cuartos se pierde | Todas las tarjetas son del mismo tamaño, sobre papel y con sombra sutil que sube al hover. Se quitaron el contador, la barra de avance, el número de cada tarjeta y el grabado de fondo. |
| Uso sobrado de esquinas recortadas | El octágono queda solo donde es firma: la ventana del hero y los botones. Tarjetas, fotos, tags, visor, menú, journal, colección y la ilustración de cada habitación van con esquinas rectas. |
| Amenities "algo sucio, con la sombra de encima" | Foto limpia arriba (sin velo oscuro), panel sólido abajo con ícono en un círculo rosa sobre la unión, título, divisor y texto. Sin números. Se conservó la animación de "reparto" de las tarjetas. |
| Fotos de Events que tapan mucho | La foto flotante que seguía al cursor se sustituyó por una foto fija a la izquierda que cambia según la fila activa; la lista queda a la derecha. La imagen ya nunca tapa el texto. Títulos más pequeños, sin números. |
| "Exit as an adventurer" como el carrusel de White Desert | Carrusel de paneles: el activo es ancho con la foto limpia, el título serif arriba a la izquierda, "Reserve the experience ✦", y abajo la etiqueta y la descripción. Los demás esperan como franjas desenfocadas y se abren al hacer clic o con las flechas. En móvil es una fila deslizable de tarjetas completas. No se inventaron precios ni temporadas. |
| Restaurante | Índice fijo con los cuatro lugares en Magneta grande; el activo se ilumina y muestra logo, lema, descripción, horario y "Reserve a table". La foto (sin oscurecer) se reemplaza con un barrido al avanzar el scroll, y se puede saltar a cada lugar con un clic. En móvil queda un bloque por lugar. |
| Intro | Más limpio: sin collage ni lista de datos; queda el statement y el texto, y el enlace lleva a la nueva galería. |
| Preloader | Solo el logo, el ícono y "Architecture for the senses". Sin barra de carga ni porcentaje. |

## 2. Hallazgos de la auditoría y correcciones

Una revisión de código independiente (sin ver el diseño) encontró 6 hallazgos altos, 7 medios y varios menores. Todos los altos y medios quedaron corregidos, salvo lo marcado como pendiente.

### Altos

| Hallazgo | Corrección |
|---|---|
| El statement del intro nunca aparecía con "reducir movimiento" activado ni sin JS | Solo se oculta cuando hay JS, y "reducir movimiento" lo muestra completo. |
| Los botones octagonales cortaban el anillo de foco del teclado | En formas recortadas (botones, estampillas, pestaña de reserva, miniaturas) el anillo se dibuja por dentro. |
| SplitText podía dejar párrafos mudos para lectores de pantalla | Los párrafos se dividen sin tocar su accesibilidad; solo los titulares llevan aria-label. El nombre gigante de cada habitación tiene una copia accesible. |
| El preloader podía tapar el sitio si fallaba un script | Solo aparece con JS y nunca con "reducir movimiento"; además, a los 7 s se retira solo por CSS. |
| El enlace "Saltar al contenido" no movía el foco | Lenis ya no lo intercepta y `<main>` recibe el foco. |
| El visor de fotos y el menú no gestionaban el foco | El visor pone el foco en "Cerrar", atrapa el Tab y lo devuelve a la miniatura. El menú bloquea la página de atrás, enfoca el primer enlace y Escape regresa al botón. |

### Medios

| Hallazgo | Corrección |
|---|---|
| En restaurantes había 3 enlaces "Reserve a table" invisibles pero enfocables | Los paneles inactivos son `inert`. |
| El foco se perdía en experiencias y en la barra de reservas | Al abrir un panel de experiencias, el foco pasa al panel y un aviso anuncia cuál se muestra. Los popovers de la barra reciben el foco, Escape y "Done" lo devuelven al campo, y Check-out ya tiene `aria-expanded`. |
| Contraste insuficiente en los fondos rosa y vino | Sobre rosa, el texto corrido usa un vino más profundo (5.7:1) y el vino puro queda para titulares. Sobre vino, el texto secundario y las etiquetas manuscritas pasan a 4.9–5.4:1. |
| Movimiento sin forma de detenerlo | El video del hero tiene un botón de pausa y no arranca con "reducir movimiento". Las reseñas solo avanzan solas cuando están en pantalla y nunca con "reducir movimiento". |
| El año del footer provocaría un error de hidratación a partir de 2027 | Corregido. |
| Los logos se cargaban como ~165 KB de JS en todas las páginas | Ahora son dos sprites SVG en caché (`/logos/`) que conservan el color de cada contexto. El JS de la primera carga del home bajó de 240 a 173 KB. |
| SEO: las habitaciones perdían `siteName` y usaban imágenes AVIF para compartir; faltaban canonical, sitemap y robots | Cada página tiene metadata OG completa y canonical. Las imágenes para compartir son JPG de 1200×630 (`/og/`). Se agregaron `sitemap.xml` y `robots.txt`, y el JSON-LD del hotel suma imagen, número de habitaciones y coordenadas. |

### Menores corregidos

- Las imágenes del menú se cargan la primera vez que se abre, no en cada página.
- Los títulos de los heroes solo se ocultan si hay JS que los vaya a revelar.
- La barra de reserva fija ya no es enfocable mientras está fuera de pantalla.
- El header oculto reaparece cuando algo dentro de él recibe el foco.
- El 404 ya no anida un segundo `<main>`.
- En la colección, Enter con teclado funciona aunque antes se haya arrastrado con el mouse.
- Los lemas en español de Mestizal y Ceniza llevan `lang="es"`.
- El selector de huéspedes se limita a la capacidad máxima real (4).
- Se eliminó código muerto: datos sin uso (incluidas las coordenadas), clases globales y un selector del footer que no aplicaba.
- En el carrusel de cuartos, al llegar con teclado a una tarjeta fuera de pantalla, la página se desplaza hasta ella.

### Encontrados en la revisión visual

- **Barra de reserva en móvil:** tapaba el título del hero. Ahora son dos filas compactas.
- **Ilustración de la habitación:** las plantas altas (p. ej. Cardón) se salían del panel, también en escritorio. Ahora siempre caben, y en tablet el panel es horizontal.
- **Página 404:** era la genérica de Next. Ahora es una página de marca, con el header en su versión sólida.
- **Botón de menú y WhatsApp del header en móvil:** no tenían nombre accesible.
- **Events en móvil:** la primera fila se quedaba "activa".

### Pendientes conocidos

- **Newsletter:** sigue siendo visual. Muestra el "gracias" pero no envía nada hasta conectarlo a la herramienta real.
- **Publicaciones de Instagram:** los enlaces van al perfil, no a cada post.
- **Magneta en WOFF2:** ver la sección 3.

## 3. Rendimiento (export estático)

- **CLS:** 0.
- **Primera carga JS:** home 173 KB (antes 240 KB), habitación 165 KB.
- **Ilustraciones de las tarjetas:** se mostraban a 50 px pero cargaban el grabado completo (≈340 KB cada uno). Ahora usan miniaturas de 8 a 20 KB (`/media/ill/sm/`).
- **Grabados decorativos de fondo:** ahora cargan de forma diferida.
- **Pendiente:** convertir Magneta de TTF (165 KB) a WOFF2 (≈60 KB). Necesita una herramienta de conversión que no está instalada en este equipo; también conviene confirmar antes la licencia web.

## 4. Por validar

- Lo que ya estaba en `NOTAS.md`: distancias aproximadas, horario del Art Walk, textos editoriales nuevos, newsletter sin conectar, licencia de Magneta y fotos de stock en experiencias y eventos.
- **Galería del patio:** confirmar que las nueve fotos elegidas representan bien la casa (todas vienen del sitio actual).
- **Carrusel de experiencias:** hoy no muestra precio ni temporada porque el sitio no los publica. Si el hotel los tiene, el diseño ya tiene el lugar para ponerlos.

## 5. Tercera ronda

- **Textos cortados (hero "San José" y otros titulares animados):** la máscara de cada línea recortaba la J, los acentos y los descendentes de Magneta. Ahora todas las máscaras de SplitText llevan un margen interno arriba y abajo (`padMasks` en `src/lib/gsap.ts`), y la animación sube más para compensar. Aplica al hero, a las páginas de habitación, a las reseñas y a todos los titulares con `data-reveal`.
- **Opción B:** versión alternativa más cercana a White Desert en `/b/`. Ver la sección "Opción B" en `NOTAS.md`.
- **Estructura:** la opción A pasó a un grupo de rutas `src/app/(a)/` con su propio layout (header, footer y reserva flotante). Sus URLs no cambian. La página 404 sigue usando el header y el footer de la A.

## 6. Cuarta ronda (revisión completa de A y B)

### Reportado en la revisión

- **Títulos todavía cortados (p. ej. "Palma Azul"):** la corrección anterior ampliaba la máscara de cada letra, pero la máscara seguía ahí después de la animación, y cualquier diferencia de métrica de la fuente volvía a cortar la parte alta de la P, la J o los acentos. Además, cada línea animada tenía un segundo recorte (`.split-line { overflow: hidden }`) dentro de la máscara. Ahora:
  - el texto se divide justo cuando entra en pantalla, anima y **vuelve a ser texto normal al terminar** (`split.revert()`), así que en reposo no hay ninguna máscara que pueda cortar;
  - se quitó el recorte interno de las líneas;
  - las máscaras tienen más margen durante la animación (0.34 a 0.4 em) y el recorrido es mayor.
  Aplica a todos los `data-reveal`, al hero del home, al hero de habitación, a las reseñas (A) y al hero de B.
- **Al entrar a una habitación la página aparecía abajo:** Lenis seguía animando hacia la posición de la página anterior cuando el clic llegaba con el scroll todavía en movimiento. Ahora, en cada cambio de página, Lenis se lleva a 0 de forma inmediata, se recalculan sus medidas y las de ScrollTrigger, y los enlaces con `#` llegan a su sección sin animación.
- **Hero del home (A) en tablet:** la J de "San José" quedaba debajo del widget de reserva (que en tablet ocupa dos filas). El espacio bajo el título ahora se calcula con la altura real del widget, más un margen para el descendente de la J.

### Encontrados en la revisión

- El header de A se quedaba oculto al llegar a una página nueva si la anterior se había dejado bajando: ahora cada página abre con el header visible.
- Guiones en horarios ("1 PM – 10 PM", "Sun – Wed"): ahora "1 PM to 10 PM", "Sun to Wed" en A y B. También se quitaron dos rayas en citas de reseñas (solo puntuación).
- La comilla decorativa de las reseñas (A) se cortaba contra el borde izquierdo en pantallas angostas: ahora nunca sale de la pantalla.
- Galería de habitación (B): repetía la misma foto del hero. Ahora empieza por la segunda foto; las habitaciones con una sola foto muestran dos de la casa con la nota "And the rest of the house".
- Selector A/B: se esconde al bajar y reaparece al subir. En teléfonos pasa a una pestaña vertical en el borde derecho, para no tapar el widget de reserva del hero ni el texto; queda por debajo de menús, cajones y el video, y no recibe foco mientras están abiertos.

### Revisión de código (A y B)

Una revisión línea por línea encontró 30 puntos. Se corrigieron los 30, salvo los tres de contenido que resultaron estar bien (ver al final).

**Uso y navegación**
- **Atrás / adelante:** antes, cada cambio de página mandaba arriba, incluso con el botón Atrás del navegador. Ahora Atrás y Adelante regresan a la altura donde se dejó la página; un enlace nuevo abre arriba o directo en su sección (`#…`), sin el salto doble que había.
- **Enlaces dentro de los menús a la misma página** (p. ej. "Mestizal" o "Rooftop pool" estando en el home de B): no hacían scroll, porque el menú abierto detiene el scroll suave y al cerrarse cancelaba el movimiento. Ahora el desplazamiento arranca cuando el menú termina de cerrarse.
- **Menú de B → experiencias:** cada experiencia del menú abre su propio panel (antes todas llevaban a la misma sección sin abrir la elegida) y llega con el título libre del header.
- **"Back to the film" (footer de B):** ahora abre la película, también desde una página de habitación.
- **Menú de A en teléfono:** no se podía desplazar con el dedo cuando el contenido no cabía (teléfonos bajos o en horizontal). Arreglado.
- **Calendario de reserva en la página de habitación (escritorio):** la sección siguiente tapaba las últimas semanas y "Clear dates". Arreglado.
- **Calendario en teléfono:** ahora es una hoja que sube desde abajo sobre un fondo oscurecido, a todo lo ancho, y la página detrás no se mueve. Antes quedaba encajonada dentro del hero, se desvanecía al hacer scroll y quedaba debajo del selector A/B.
- **Widget de reserva del hero (A):** si se hacía scroll durante la animación de entrada, el widget podía quedar semitransparente al volver arriba. Arreglado.
- **Película de B:** con la película abierta la página de atrás ya no se desplaza, y al cerrarla no hay salto.
- **Hero de B en teléfono:** el pie de foto ("Organ pipe cactus…") pasaba por debajo del botón de reserva. Ahora va encima.
- **Fila de habitaciones de B:** al recorrerla con el teclado se desplazaba de lado y dejaba una franja vacía. Arreglado.
- **Marquesina:** al subir con el scroll podía detenerse. Arreglado.
- **Palabra gigante del hero de B:** se vuelve a medir cuando termina de cargar la tipografía, para que nunca se salga del marco.

**Accesibilidad**
- Los titulares que aún no se animaban estaban ocultos también para lectores de pantalla (solo se veía el h1). Ahora están siempre en el árbol de accesibilidad; solo cambia su opacidad.
- Con "reducir movimiento" activado: el carrusel de habitaciones de A ya se puede recorrer completo (antes 6 o 7 habitaciones quedaban inalcanzables) y el hero de A mide una pantalla en lugar de 2.3 de scroll vacío.
- Pestañas del menú de B con el patrón correcto (flechas, Inicio/Fin, una sola pestaña en el orden de tabulación); el botón de cerrar salió de la lista de pestañas.
- El foco ya no se escapa de los menús abiertos (ni al header de B ni al selector A/B), la pestaña flotante "Book your stay" ya no recibe foco cuando está oculta, y al cerrar la reserva de B abierta desde el menú, el foco vuelve al botón "Book" del header.
- Botones de pausa: ya no anuncian "presionado" además de cambiar su texto. El botón "Search" del teléfono se llama igual para el control por voz.
- El selector A/B no puede quedarse bloqueado si se vuelve a A con un cajón de B abierto.

**Detalles visuales**
- Se quitó la línea con barrido rosa al pasar el cursor en las tarjetas de amenidades (era un subrayado decorativo).
- Selector A/B: de 861 a 900 px quedaba debajo de la barra de reserva de A. Ahora ese rango usa la pestaña lateral del teléfono (y en B la pestaña lateral de reserva se oculta desde 900 px, igual que en A).
- El efecto de la palabra LAIVA del footer de A se recalcula después de las secciones fijas al volver al home.

**Contenido**
- "Google review" → "Guest review", como en la opción B (no hay fuente que diga que vienen de Google).
- "Best rate, booked direct" → "Booked directly with the hotel" (el sitio actual solo dice que las reservas se contratan directo con el hotel; no promete mejor tarifa).
- Se quitaron del marcado para buscadores (JSON-LD) unas coordenadas que eran del centro del pueblo, no del hotel.
- **Se quedan, porque sí vienen del sitio actual:** la apertura de Rosa Blanca (enero 2027) y Ceiba en la lista de hoteles de Ciudad de México.
- **Siguen pendientes de confirmar con el hotel** (ya estaban anotados en `NOTAS.md`): "unos 20 minutos" desde el aeropuerto y el Art Walk de jueves, de noviembre a junio. Son datos públicos aproximados, no del hotel.
