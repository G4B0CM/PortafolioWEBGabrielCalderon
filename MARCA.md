# Marca: Gabriel Calderón (marca personal) · Paleta Noir

Idea central: **joven pero capaz**. Señal clara en medio del ruido: un analista de fraude que detecta la anomalía a
tiempo. Negro profundo que da seriedad, verde lima que da energía y cian como la señal que alerta.

## Color
Tokens en `src/theme/noirTheme.ts` (tema de Astryx). Fuera de ese archivo, nunca colores literales.
Tema **oscuro por defecto** (no sigue al sistema); el claro solo se activa con el botón (`data-theme="light"`).

| Token de Astryx | Oscuro (defecto) | Claro | Uso |
|---|---|---|---|
| `--color-background-body` | `#0A0A0B` | `#FAFAF7` | Fondo |
| `--color-background-muted` | `#111113` | `#F1F2EC` | Bandas alternas |
| `--color-background-surface` | `#161618` | `#FFFFFF` | Superficie de la figura y menú |
| `--color-border` | `#26272A` | `#E1E3D8` | Divisores |
| `--color-text-primary` | `#F4F5F0` | `#0B0B0C` | Texto principal |
| `--color-text-secondary` | `#A6A9A1` | `#4B4E46` | Texto secundario |
| `--color-accent` | `#C6FF3D` | `#0B0B0C` | Relleno del botón principal |
| `--color-text-accent` | `#C6FF3D` | `#3A6A00` | Marca como texto, acción y resultado |
| `--color-signal` | `#22E1F0` | `#00707F` | Cian: señal detectada (punto del logo, progreso, figura) |

## Tipografía
- Titulares: **League Spartan** 600–800 (Google Fonts). Geométrica, firme.
- Acento itálico: **Instrument Serif Italic** solo para 1–2 palabras clave dentro de un titular (`<em>`), en
  `--brand-ink`. Nunca en párrafos ni en frases completas.
- Cuerpo, etiquetas e interfaz: **Clear Sans** 400/500/700 (Intel, Apache 2.0), alojada en `public/static/fonts/`.
- Cifras grandes: League Spartan con numerales tabulares.

## Composición y patrones firma
- **Colapso**: 36 placas, una por hora de detección, que se compactan hasta una al hacer scroll. Firma del hero,
  junto a las cifras, que van primero.
- Cifras grandes con el «antes y después» (36 h tachado, 5 min).
- Radios: 10 px (controles), 18 px (contenedores).
- Sin etiquetas sobre los títulos, sin mayúsculas espaciadas, sin puntos decorativos. Filas y líneas antes que tarjetas.
- La cursiva de acento va solo en el titular del hero.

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
