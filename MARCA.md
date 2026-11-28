# Marca: Gabriel Calderón (marca personal) · Paleta Noir

Idea central: **joven pero capaz**. Señal clara en medio del ruido: un analista de fraude que detecta la anomalía a
tiempo. Negro profundo que da seriedad, verde lima que da energía y cian como la señal que alerta.

## Color
Tokens en `static/css/styles.css` (`:root`). Fuera de ese bloque, nunca colores literales.
Tema **oscuro por defecto** (no sigue al sistema); el claro solo se activa con el botón (`data-theme="light"`).

| Token | Oscuro (defecto) | Claro | Uso |
|---|---|---|---|
| `--bg` | `#0A0A0B` | `#FAFAF7` | Fondo |
| `--bg-soft` | `#111113` | `#F1F2EC` | Bandas alternas |
| `--surface` | `#161618` | `#FFFFFF` | Tarjetas |
| `--line` | `#26272A` | `#E1E3D8` | Bordes, divisores |
| `--ink` | `#F4F5F0` | `#0B0B0C` | Texto principal, titulares |
| `--ink-2` | `#A6A9A1` | `#4B4E46` | Texto secundario |
| `--brand` | `#C6FF3D` (lima) | `#0B0B0C` (negro) | Relleno de CTAs y elementos de marca |
| `--on-brand` | `#0A0A0B` | `#C6FF3D` | Texto sobre `--brand` |
| `--brand-ink` | `#C6FF3D` | `#3A6A00` | Marca usada como texto (contraste AA) |
| `--cyan` | `#22E1F0` | `#00C2D9` | La señal: puntos, foco, anomalía |
| `--cyan-ink` | `#5CEBF5` | `#00707F` | Cian usado como texto |
| `--grad` | lima → `#7CF29A` → cian | negro → `#18321F` | Único gradiente (CTA final, barras) |
| `--on-grad` | `#0A0A0B` | `#C6FF3D` | Texto sobre el gradiente |

## Tipografía
- Titulares: **League Spartan** 600–800 (Google Fonts). Geométrica, firme.
- Acento itálico: **Instrument Serif Italic** solo para 1–2 palabras clave dentro de un titular (`<em>`), en
  `--brand-ink`. Nunca en párrafos ni en frases completas.
- Cuerpo e interfaz: **Clear Sans** 400/500/700 y 400 itálica (Intel, Apache 2.0), alojada en `static/fonts/`.
- Datos, cifras y etiquetas: **Geist Mono** 500.

## Composición y patrones firma
- **La señal**: una línea de transacciones en lima con un pico marcado por un anillo cian. Es la firma; aparece en el
  hero y en la imagen para compartir, nunca como relleno.
- Cifras en mono, grandes, con el "antes → después" (~~36 h~~ → 5 min).
- Radios: 10 px (controles), 18–24 px (tarjetas). Sombras profundas y neutras, sin glow neón.
- Etiquetas de sección en mono, en mayúsculas pequeñas, con un punto cian.

## Movimiento
- Curva `cubic-bezier(.2,.7,.2,1)`, 500–700 ms en aparición y 150–200 ms en gestos. Solo `transform` y `opacity`.
- Hover dentro de `@media (hover: hover) and (pointer: fine)`. Todo respeta `prefers-reduced-motion`.

## Voz
- Primera persona, cercano y seguro, frases cortas. Cifras reales antes que adjetivos.
- Prohibido: emojis, "apasionado por", "el software del futuro", cifras no confirmadas.
- Nunca nombrar al empleador, autoridades universitarias ni datos institucionales (ver `docs/contenido.md`).

## Iconos y logo
- Iconos: SVG inline estilo Lucide, stroke 2, `currentColor`.
- Logo: "Gabriel Calderón" en League Spartan 700 con un punto cian pulsante (la señal en vivo). Favicon: "G" blanca
  sobre negro con punto lima.
- Imagen para compartir: `static/img/og.png` (1200×630), regenerar si cambia la marca.
