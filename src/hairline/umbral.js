/**
 * Umbral: a row of transactions, each a block as tall as its risk, and a rule
 * rail on two posts behind them. The pointer's height sets the rail; the blocks
 * that stand above it slide out of the row and take the bright stroke,
 * because the rule would block them. At rest the rail is calibrated and catches two. The slider is the
 * stiffness of the rail's spring.
 */
const {
  Cam, clamp, facing, fit, prism, proj, rings, spring, stepS,
  mk, pointer, put, register, disposer, solid, tween, tset, tval, tdone,
} = HL;

const H = [16, 26, 20, 34, 22, 66, 30, 18, 44, 24, 56];
const PITCH = 17, W = 11, D = 22, LEN = H.length * PITCH, TOP = 76;
const REST = 50, LO = 10, HI = 72, BACK = -14, RT = 3, OUT = 18;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.42);
  fit(C, [[-14, BACK - 6, -6], [LEN + 10, D + OUT + 6, -6], [LEN + 10, BACK - 6, -6], [-14, D + OUT + 6, -6], [-8, BACK, TOP]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const box = (x0, y0, x1, y1, r, b, z0, z1) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    const el = solid(g);
    put(el, prism(P, front, ring, inner, z0, z1));
    return { el, ring, inner };
  };

  // back to front: the base, the two posts, the rail, then the row
  box(-14, BACK - 6, LEN + 10, D + OUT + 6, 8, 2, -6, 0);
  box(-10, BACK, -6, BACK + 4, 2, 0.8, 0, TOP);
  const rail = box(-8, BACK, LEN + 4, BACK + 4, 2, 0.8, REST, REST + RT);
  box(LEN + 2, BACK, LEN + 6, BACK + 4, 2, 0.8, 0, TOP);
  const blocks = H.map((h, i) => ({ h, i, y: tween(0), at: 0, ...box(i * PITCH, 0, i * PITCH + W, D, 3, 1, 0, h) }));

  const rule = spring(REST, { k: value, eps: 0.05 });
  let drawn = NaN;
  const base = P(LEN / 2, BACK, 0)[1], unit = base - P(LEN / 2, BACK, 1)[1];

  function mark() {
    let n = 0;
    const now = performance.now();
    for (const b of blocks) {
      const out = b.h > rule.t;
      if (out) n++;
      b.el.sil.classList.toggle("hi", out);
      tset(b.y, out ? OUT : 0, now, Math.abs(b.i - 5) * 35);
    }
    return n;
  }

  function slide(b, y) {
    if (y === b.at) return;
    b.at = y;
    const [ring, inner] = rings(b.i * PITCH, y, b.i * PITCH + W, y + D, 3, 1);
    put(b.el, prism(P, front, ring, inner, 0, b.h));
  }

  const B = register(stage, (dt, now) => {
    let moving = stepS(rule, dt);
    for (const b of blocks) {
      slide(b, tval(b.y, now));
      if (!tdone(b.y, now)) moving = true;
    }
    if (rule.x !== drawn) {
      drawn = rule.x;
      put(rail.el, prism(P, front, rail.ring, rail.inner, drawn, drawn + RT));
    }
    return moving;
  });
  bag.add(B.unregister);

  function aim(z) {
    rule.t = z === null ? REST : clamp(z, LO, HI);
    const n = mark();
    read.textContent = z === null ? "rest" : "block " + n;
    B.wake();
  }
  mark();
  B.wake();

  bag.add(pointer(stage, {
    move: (p) => aim((base - p[1]) / unit),
    leave: () => aim(null),
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { rule.k = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "umbral",
  means: "A row of transactions behind a rule rail: lower the rail and more of them are blocked.",
  rules: [1, 4, 5, 8],
  range: [60, 100, 170],
  tour: [[200, 60], [200, 250], [200, 130], null],
  mount,
});
