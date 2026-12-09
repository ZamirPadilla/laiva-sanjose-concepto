# LAIVA San José · Concepto de rediseño

Prototipo en código del sitio de LAIVA San José by Tasman, con dos propuestas para compararlas lado a lado. Es un upgrade del sitio actual, no un reinicio: conserva el orden de secciones, el motor de reservas, las habitaciones, los restaurantes y los datos de contacto, y encima añade una capa de marca construida desde el brandbook.

| | Opción A | Opción B |
|---|---|---|
| Idea | Más "Laiva": crema y verde noche, esquinas octagonales del manual, titulares Magneta, más color por sección | Más cerca de White Desert: papel y tinta Petróleo, tipografía en mayúsculas, fotos a sangre, reserva en un cajón lateral |
| URL | `/` y `/rooms/[slug]/` | `/b/` y `/b/rooms/[slug]/` |
| Código | `src/app/(a)/`, `src/components/home`, `src/components/room` | `src/app/b/`, `src/components/b` |

El selector **Option A / B** lleva a la página equivalente de la otra opción.

## Verlo en línea

- Opción A: https://zamirpadilla.github.io/laiva-sanjose-concepto/
- Opción B: https://zamirpadilla.github.io/laiva-sanjose-concepto/b/

Se publica con GitHub Pages cada vez que se sube un cambio a `main` (ver `.github/workflows/pages.yml`). Esa versión no se indexa en buscadores.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # export estático en /out
```

Para revisar el export, sirve la carpeta `out` con cualquier servidor estático, por ejemplo `python3 -m http.server 4310 --directory out`.

Para construirlo como en GitHub Pages (dentro de una subcarpeta), define `NEXT_PUBLIC_BASE_PATH=/laiva-sanjose-concepto` antes de `npm run build`. Las rutas a archivos de `public/` pasan por `asset()` en `src/lib/asset.ts` para recibir ese prefijo.

## Stack

Next.js 15 (App Router, export estático) · React 19 · TypeScript · GSAP 3.13 (ScrollTrigger y SplitText) · Lenis · CSS Modules.

## Documentación

- [NOTAS.md](NOTAS.md): qué se tomó del brandbook, referencias aplicadas, correcciones respecto al sitio actual, diferencias entre A y B y lo que falta validar con el hotel.
- [AUDITORIA.md](AUDITORIA.md): rondas de revisión, hallazgos y cambios aplicados.

## Aviso

Concepto de diseño, no es el sitio oficial del hotel. Las fotos, logos y textos vienen del sitio actual de LAIVA San José, y la fuente Magneta es del brandbook; todos pertenecen a sus titulares. Antes de publicar falta confirmar con el hotel la licencia de Magneta y algunos datos aproximados (ver NOTAS.md).
