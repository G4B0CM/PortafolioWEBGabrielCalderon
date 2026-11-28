# Marca: Gabriel Calderón (marca personal)

Idea central: **joven pero capaz**. Señal clara en medio del ruido: un analista de fraude que detecta la anomalía a
tiempo. Azules profundos que dan confianza, cian que da energía, mucho blanco para respirar.

## Color
Tokens en `static/css/styles.css` (`:root`). Fuera de ese bloque, nunca colores literales.

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--bg` | `#FFFFFF` | `#071226` | Fondo |
| `--bg-soft` | `#F3F7FC` | `#0B1A33` | Bandas alternas |
| `--surface` | `#FFFFFF` | `#0E1F3D` | Tarjetas |
| `--line` | `#DDE6F1` | `#1C3157` | Bordes, divisores |
| `--ink` | `#0A1A3A` | `#EAF2FF` | Texto principal, titulares |
| `--ink-2` | `#45536E` | `#A3B3CF` | Texto secundario |
| `--brand` | `#1E4FD8` | `#6B97FF` | CTAs, enlaces, marca |
| `--cyan` | `#00B8D9` | `#22D3EE` | Acento decorativo, señal, foco |
| `--cyan-ink` | `#00708A` | `#5EE3F5` | Cian cuando es texto (contraste AA) |

- Temas: claro por defecto, oscuro con `prefers-color-scheme` y botón (`data-theme`).
- Único gradiente permitido: `--grad` 135° de `--brand` a `--cyan` (CTA final, detalles de marca).

## Tipografía
- Titulares: **Bricolage Grotesque** 600–800 (personalidad, cercano).
- Cuerpo e interfaz: **Geist** 400–600.
- Datos, cifras y etiquetas: **Geist Mono** 500.
- Prohibidas: Inter, Roboto, Arial como elección de diseño.

## Composición y patrones firma
- **La señal**: una línea de transacciones con un pico marcado por un anillo cian. Es la firma; aparece en el hero y
  como acento puntual, nunca como relleno.
- Cifras en mono, grandes, con el "antes → después" (36 h → 5 min).
- Radios: 10 px (controles), 18 px (tarjetas). Sombras suaves y azuladas, sin glow neón.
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
- Logo: el nombre "Gabriel Calderón" en Bricolage Grotesque 700 con un punto cian pulsante (la señal en vivo).
