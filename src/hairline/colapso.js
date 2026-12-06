/**
 * Colapso: a stack of 36 plates on a base, one plate per hour of detection time.
 * The pointer's height, or the page's scroll through `at`, presses the stack
 * down: the plates above the chosen hour merge into the one that stays on top,
 * until a single plate is left. The top plate takes the bright stroke. The
 * slider is the stiffness of the spring.
 */
const {
  Cam, clamp, facing, fit, prism, proj, rings, spring, stepS,
  mk, pointer, put, register, disposer, solid,
} = HL;

const N = 36, W = 92, T = 3.4, PITCH = 4.8;
/** Each plate sits a little off the one below, so the stack never reads as a block. */
const off = (j) => [Math.sin(j * 0.55) * 5, Math.cos(j * 0.4) * 4];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.18);
  const top = (N - 1) * PITCH + T;
  fit(C, [[-14, -14, -8], [W + 14, W + 14, -8], [W + 14, -14, -8], [-14, W + 14, -8], [0, 0, top], [W, 0, top]], 200, 164);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const base = solid(g);
  const [b0, b1] = rings(-14, -14, W + 14, W + 14, 12, 2.2);
  put(base, prism(P, front, b0, b1, -8, -2));
  const plates = Array.from({ length: N }, () => solid(g));

  const hours = spring(N, { k: value, eps: 0.02 });
  let drawn = NaN, scrolled = N, hover = null;

  function draw(h) {
    plates.forEach((el, i) => {
      const j = Math.min(i, h - 1);
      const [dx, dy] = off(j);
      const [ring, inner] = rings(dx, dy, W + dx, W + dy, 9, 1.8);
      put(el, prism(P, front, ring, inner, j * PITCH, j * PITCH + T));
      el.sil.classList.toggle("hi", i >= h - 1);
    });
  }

  const B = register(stage, (dt) => {
    const moving = stepS(hours, dt);
    if (hours.x !== drawn) { drawn = hours.x; draw(drawn); }
    return moving;
  });
  bag.add(B.unregister);

  function aim() {
    hours.t = hover === null ? scrolled : hover;
    B.wake();
  }
  draw(N);
  B.wake();

  const floor = P(W / 2, W / 2, 0)[1], per = (floor - P(W / 2, W / 2, PITCH)[1]);
  bag.add(pointer(stage, {
    move: (p) => {
      hover = clamp(Math.round((floor - p[1]) / per) + 1, 1, N);
      read.textContent = hover + " h";
      aim();
    },
    leave: () => { hover = null; read.textContent = "rest"; aim(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { hours.k = v; },
    /** Progress from 0 (36 hours) to 1 (one plate), given by the page's scroll. */
    at: (p) => { scrolled = N - clamp(p, 0, 1) * (N - 1); aim(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "colapso",
  means: "Thirty-six plates, one per hour of detection time, press down until a single one is left.",
  rules: [1, 4, 5, 8],
  range: [60, 100, 170],
  tour: [[200, 60], [200, 170], [200, 260], null],
  mount,
});
