// Monta la figura «Umbral» sobre el motor Hairline sin modificar el motor.
import { useEffect, useRef, useState } from 'react';
import kernel from './hairline/kernel.js?raw';
import figure from './hairline/umbral.js?raw';

// Ambos archivos son scripts clásicos del repo (no entrada de usuario): se evalúan tal cual.
function load() {
  const HL = new Function(`${kernel}\nreturn HL;`)();
  let def;
  new Function('HL', 'hairline', figure)(HL, (d) => { def = d; });
  return { HL, def };
}

export default function RuleFigure({ t }) {
  const stage = useRef(null);
  const [read, setRead] = useState('rest');

  useEffect(() => {
    const { HL, def } = load();
    const el = stage.current;
    HL.inject(document);
    el.setAttribute('data-hairline', def.name);
    const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, el);
    let text = 'rest';
    const out = {
      get textContent() { return text; },
      set textContent(value) { text = value; setRead(value); },
    };
    const handle = def.mount({ stage: el, svg, read: out }, def.range[1]);
    return () => handle.destroy();
  }, []);

  const n = read.startsWith('block ') ? Number(read.slice(6)) : null;
  return (
    <figure className="rule">
      <div ref={stage} className="rule-stage" role="img" aria-label={t.label} />
      <figcaption>{n === null ? t.rest : t.blocked(n)}</figcaption>
    </figure>
  );
}
