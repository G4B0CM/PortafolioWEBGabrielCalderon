// Monta la figura «Colapso» sobre el motor Hairline sin modificar el motor, y la mueve con el scroll.
import { useEffect, useRef, useState } from 'react';
import kernel from './hairline/kernel.js?raw';
import figure from './hairline/colapso.js?raw';

// Ambos archivos son scripts clásicos del repo (no entrada de usuario): se evalúan tal cual.
function load() {
  const HL = new Function(`${kernel}\nreturn HL;`)();
  let def;
  new Function('HL', 'hairline', figure)(HL, (d) => { def = d; });
  return { HL, def };
}

export default function StackFigure({ t }) {
  const stage = useRef(null);
  const [scrolled, setScrolled] = useState(36);
  const [pointed, setPointed] = useState(null);

  useEffect(() => {
    const { HL, def } = load();
    const el = stage.current;
    HL.inject(document);
    el.setAttribute('data-hairline', def.name);
    const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, el);
    const out = { set textContent(value) { setPointed(value === 'rest' ? null : parseInt(value, 10)); } };
    const handle = def.mount({ stage: el, svg, read: out }, def.range[1]);

    // La pila termina de compactarse cuando la figura llega al tercio superior de la ventana.
    const onScroll = () => {
      const box = el.getBoundingClientRect();
      const travel = Math.max(240, box.top + window.scrollY + box.height / 2 - window.innerHeight * 0.35);
      const p = Math.min(1, Math.max(0, window.scrollY / travel));
      handle.at(p);
      setScrolled(Math.round(36 - p * 35));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      handle.destroy();
    };
  }, []);

  const hours = pointed ?? scrolled;
  return (
    <figure className="stack">
      <div ref={stage} className="stack-stage" role="img" aria-label={t.label} />
      {/* La última placa representa el resultado real: 5 minutos. */}
      <figcaption>{t.caption(hours > 1 ? `${hours} h` : '5 min')}</figcaption>
    </figure>
  );
}
