# Portafolio de Gabriel Calderón

Sitio personal estático (una página, bilingüe EN/ES) para conseguir un rol remoto en Data/ML y Fraud Analytics.
Público: reclutadores del exterior. Publicado en GitHub Pages desde `main`.

## Stack
Vite + React 19 + Astryx (beta, versiones fijas en `package.json`). La figura del hero usa el motor Hairline.

## Comandos
- `npm install` la primera vez (Node 22.13 o superior).
- Desarrollo: `npm run dev`.
- Producción: `npm run build` (genera `dist/` con el HTML en inglés prerenderizado); `npm run preview` para revisarlo.
- Tema: tras editar `src/theme/noirTheme.ts`, `npm run theme` y commitear lo generado.
- Despliegue: push a `main`; GitHub Actions publica `dist/` (Pages > Source: GitHub Actions).

## Estructura
- `src/App.jsx`: composición de la página. `src/content.js`: todo el texto, `en` y `es` con las mismas claves.
- `src/styles.css`: composición. Colores, radios y fuentes salen de `src/theme/noirTheme.ts`.
- `src/hairline/umbral.js`: la figura. `src/hairline/kernel.js` no se edita.
- `index.html`: metadatos y SEO. `public/static/`: imágenes y fuentes.
- `docs/contenido.md`: fuente de verdad del contenido. `MARCA.md`: fuente de verdad visual.

## Responsive: regla permanente
Mobile-first. Se verifica en 320, 375, 768, 1024, 1440 y 1920 px. Cero scroll horizontal, objetivos táctiles ≥ 44 px
y texto de cuerpo ≥ 16 px. Nada depende del hover.

## Prohibido
- Inventar cifras, premios o testimonios. Lo que falte queda fuera del sitio hasta tenerlo (`[PENDIENTE]` en
  `docs/contenido.md`).
- Nombrar al empleador, vincular TITA con alguna entidad, publicar su repo o coautor, o nombres de autoridades.
- Librerías por CDN sin versión fija. Hoy el sitio no usa ninguna.

## SEO
Un solo H1. `lang` se actualiza al cambiar de idioma. Imágenes con `alt`, `width` y `height`.
