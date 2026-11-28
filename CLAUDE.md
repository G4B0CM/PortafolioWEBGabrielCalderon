# Portafolio de Gabriel Calderón

Sitio personal estático (una página, bilingüe EN/ES) para conseguir un rol remoto en Data/ML y Fraud Analytics.
Público: reclutadores del exterior. Publicado en GitHub Pages desde `main`.

## Comandos
- Sin dependencias ni build: HTML, CSS y JS planos.
- Desarrollo: `python -m http.server 8000` y abrir http://localhost:8000
- Producción: push a `main` (GitHub Pages sirve la raíz).

## Estructura
- `index.html`: contenido en inglés (texto por defecto y para SEO). Cada texto traducible lleva `data-i18n="clave"`.
- `static/js/i18n.js`: diccionario ES con las mismas claves. Si cambias un texto en EN, actualiza su clave en ES.
- `static/js/main.js`: tema, idioma, menú móvil y animaciones de aparición.
- `static/css/styles.css`: tokens de marca en `:root` y estilos.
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
