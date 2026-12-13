/**
 * Ink & Wash Storybook Diagram Engine
 * 100% original, commercially-safe procedural hand-drawn SVG engine
 * created for "Plux's Book of Stupid Answers" (sh*t you should know but don't).
 *
 * Uses spring-smoothed nib physics for variable-pressure ink outlines,
 * slightly off-register watercolour washes, storybook pen hatching,
 * and a reactive state-machine player with clickable comic quips.
 */

export const PALETTE = {
  ink: '#282119',
  inkSoft: '#524538',
  paper: '#fbf6ea',
  paperWarm: '#f3ead6',
  washGold: '#e9c46a',
  washGoldBright: '#f4d58d',
  washSage: '#b7c9a8',
  washTeal: '#8ab0ab',
  washSky: '#b8cde0',
  washCoral: '#e08d79',
  washRed: '#c44536',
  washClay: '#d6b588',
  washLavender: '#c8bed8',
  washCream: '#fffdf7',
  shadow: '#cfc3ab',
  greenOk: '#3d7a5a'
};

/** Deterministic PRNG (Mulberry-style 32-bit) so hand wobble stays stable across redraws */
export function createRng(seed = 42) {
  let state = seed >>> 0;
  return function rand() {
    state = (state + 0x9e3779b9) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 16), 0x85ebca6b) >>> 0;
    z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35) >>> 0;
    return ((z ^ (z >>> 16)) >>> 0) / 4294967296;
  };
}

const fmt = (n) => Number(n.toFixed(1));

/** Resample a polyline into uniform small steps */
function subdivide(points, stepLen = 3.5) {
  if (points.length < 2) return points.slice();
  const res = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const segments = Math.max(1, Math.ceil(dist / stepLen));
    for (let s = 0; s < segments; s++) {
      const t = s / segments;
      res.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
  }
  res.push(points[points.length - 1]);
  return res;
}

/** Catmull-Rom smooth spline through control points */
export function smoothCurve(pts, closed = false, density = 3) {
  const n = pts.length;
  if (n < 3) return pts.slice();
  const getPt = (idx) =>
    closed ? pts[((idx % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, idx))];
  const out = [];
  const count = closed ? n : n - 1;
  for (let i = 0; i < count; i++) {
    const p0 = getPt(i - 1);
    const p1 = getPt(i);
    const p2 = getPt(i + 1);
    const p3 = getPt(i + 2);
    const segLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const steps = Math.max(2, Math.ceil(segLen / density));
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1[0] +
          (-p0[0] + p2[0]) * t +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y =
        0.5 *
        (2 * p1[1] +
          (-p0[1] + p2[1]) * t +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      out.push([x, y]);
    }
  }
  if (!closed) out.push(pts[n - 1].slice());
  return out;
}

/** Simulate hand inertia chasing target points on a damped spring */
function springFollow(points, stiffness = 0.24, damping = 0.68) {
  if (points.length < 3) return points;
  let [x, y] = points[0];
  let vx = (points[1][0] - x) * 0.4;
  let vy = (points[1][1] - y) * 0.4;
  const out = [[x, y]];
  const lookAhead = 2;
  for (let i = 1; i < points.length + lookAhead; i++) {
    const target = points[Math.min(points.length - 1, i)];
    vx = vx * damping + (target[0] - x) * stiffness;
    vy = vy * damping + (target[1] - y) * stiffness;
    x += vx;
    y += vy;
    out.push([x, y]);
  }
  return out;
}

/**
 * Create a new SketchCanvas builder that accumulates SVG markup
 * with organic dip-pen strokes and watercolour washes.
 */
export function createSketchCanvas(seed = 101) {
  const rand = createRng(seed);
  const layers = [];

  function waveSum(harmonics = 3, minWave = 18, maxWave = 140) {
    const comps = [];
    for (let i = 0; i < harmonics; i++) {
      const wl = minWave + rand() * (maxWave - minWave);
      comps.push({
        freq: (Math.PI * 2) / wl,
        phase: rand() * Math.PI * 2,
        amp: (0.45 + rand() * 0.55) / harmonics
      });
    }
    return (s) => comps.reduce((acc, c) => acc + Math.sin(s * c.freq + c.phase) * c.amp, 0);
  }

  /** Variable-pressure filled ink stroke */
  function inkStroke(rawPts, opts = {}) {
    const {
      width = 2.1,
      color = PALETTE.ink,
      wobble = 0.85,
      overshoot = 1.8,
      opacity = 1,
      cls = ''
    } = opts;
    if (rawPts.length < 2) return;

    let pts = rawPts.map((p) => [p[0], p[1]]);
    if (overshoot > 0 && pts.length >= 2) {
      const [a0, a1] = [pts[0], pts[1]];
      const la = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) || 1;
      const oa = overshoot * (0.3 + rand() * 0.7);
      pts[0] = [a0[0] - ((a1[0] - a0[0]) / la) * oa, a0[1] - ((a1[1] - a0[1]) / la) * oa];

      const [z0, z1] = [pts[pts.length - 2], pts[pts.length - 1]];
      const lz = Math.hypot(z1[0] - z0[0], z1[1] - z0[1]) || 1;
      const oz = overshoot * (0.3 + rand() * 0.7);
      pts[pts.length - 1] = [z1[0] + ((z1[0] - z0[0]) / lz) * oz, z1[1] + ((z1[1] - z0[1]) / lz) * oz];
    }

    const traced = springFollow(subdivide(pts, 3.0));
    const dists = [0];
    for (let i = 1; i < traced.length; i++) {
      dists.push(
        dists[i - 1] + Math.hypot(traced[i][0] - traced[i - 1][0], traced[i][1] - traced[i - 1][1])
      );
    }
    const totalLen = dists[dists.length - 1] || 1;
    const drift = waveSum(3, 28, Math.max(90, totalLen * 1.4));
    const micro = waveSum(2, 7, 24);
    const pressure = waveSum(3, 24, 160);

    const leftEdge = [];
    const rightEdge = [];

    for (let i = 0; i < traced.length; i++) {
      const s = dists[i];
      const prev = traced[Math.max(0, i - 1)];
      const next = traced[Math.min(traced.length - 1, i + 1)];
      let tx = next[0] - prev[0];
      let ty = next[1] - prev[1];
      const tl = Math.hypot(tx, ty) || 1;
      tx /= tl;
      ty /= tl;
      const nx = -ty;
      const ny = tx;

      const lat = (drift(s) * 1.15 + micro(s) * 0.28) * wobble;
      const cx = traced[i][0] + nx * lat;
      const cy = traced[i][1] + ny * lat;

      const taperIn = Math.min(1, s / 4.5);
      const taperOut = Math.min(1, (totalLen - s) / 5.5);
      const nibPool = 1 + 0.24 * Math.exp(-s / 5);
      const halfW =
        (width * 0.5) *
        (1 + 0.18 * pressure(s)) *
        (0.45 + 0.55 * Math.min(taperIn, taperOut)) *
        nibPool;

      leftEdge.push([cx + nx * halfW, cy + ny * halfW]);
      rightEdge.unshift([cx - nx * halfW, cy - ny * halfW]);
    }

    const ring = [...leftEdge, ...rightEdge];
    const d = 'M' + ring.map((p) => `${fmt(p[0])} ${fmt(p[1])}`).join('L') + 'Z';
    const classAttr = cls ? ` class="${cls}"` : '';
    const opAttr = opacity < 1 ? ` opacity="${opacity}"` : '';
    layers.push(`<path${classAttr} fill="${color}"${opAttr} d="${d}"/>`);
  }

  function inkClosed(pts, opts = {}) {
    if (pts.length < 3) return;
    inkStroke([...pts, pts[0], pts[1]], { overshoot: 0.4, ...opts });
  }

  /** Off-register watercolour polygon wash */
  function waterWash(pts, color, opts = {}) {
    const {
      offsetX = 1.6,
      offsetY = 1.3,
      wobble = 1.35,
      opacity = 0.88,
      filter = true
    } = opts;
    if (pts.length < 3) return;
    const dense = subdivide([...pts, pts[0]], 7);
    const edgeWave = waveSum(3, 16, 95);
    let dist = 0;
    const warped = dense.map((p, i) => {
      const prev = dense[Math.max(0, i - 1)];
      const next = dense[Math.min(dense.length - 1, i + 1)];
      const dx = next[0] - prev[0];
      const dy = next[1] - prev[1];
      const l = Math.hypot(dx, dy) || 1;
      dist += 7;
      const shift = edgeWave(dist) * wobble;
      return [p[0] + offsetX - (dy / l) * shift, p[1] + offsetY + (dx / l) * shift];
    });
    const d = 'M' + warped.map((p) => `${fmt(p[0])} ${fmt(p[1])}`).join('L') + 'Z';
    const flt = filter ? ' filter="url(#watercolor-wash)"' : '';
    layers.push(`<path fill="${color}" opacity="${opacity}"${flt} d="${d}"/>`);
  }

  /** Rounded rectangle polygon points */
  function roundedRectPts(x, y, w, h, r = 10) {
    const rad = Math.min(r, w / 2, h / 2);
    const pts = [];
    const corners = [
      [x + w - rad, y + rad, -Math.PI / 2, 0],
      [x + w - rad, y + h - rad, 0, Math.PI / 2],
      [x + rad, y + h - rad, Math.PI / 2, Math.PI],
      [x + rad, y + rad, Math.PI, Math.PI * 1.5]
    ];
    for (const [cx, cy, a0, a1] of corners) {
      for (let i = 0; i <= 4; i++) {
        const a = a0 + ((a1 - a0) * i) / 4;
        pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
      }
    }
    return pts;
  }

  /** Ellipse / organic circle polygon points */
  function ellipsePts(cx, cy, rx, ry = rx, steps = 26, bump = 0) {
    const pts = [];
    const phase = rand() * Math.PI * 2;
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const m = 1 + bump * Math.sin(t * 3 + phase);
      pts.push([cx + Math.cos(t) * rx * m, cy + Math.sin(t) * ry * m]);
    }
    return pts;
  }

  /** Storybook shaded card / box */
  function card(x, y, w, h, opts = {}) {
    const {
      fill = PALETTE.washCream,
      shadow = true,
      radius = 12,
      width = 2.2,
      stroke = PALETTE.ink,
      wobble = 0.85,
      washOpacity = 0.92
    } = opts;
    const pts = roundedRectPts(x, y, w, h, radius);
    if (shadow) {
      const shPts = roundedRectPts(x + 4, y + 5, w, h, radius);
      waterWash(shPts, PALETTE.shadow, { offsetX: 0, offsetY: 0, opacity: 0.45, filter: false });
    }
    if (fill) {
      waterWash(pts, fill, { opacity: washOpacity });
    }
    inkClosed(pts, { width, color: stroke, wobble });
  }

  /** Hand-drawn circle/badge */
  function disc(cx, cy, r, fill, opts = {}) {
    const pts = ellipsePts(cx, cy, r, r * 0.97, 26, 0.02);
    if (opts.shadow) {
      waterWash(ellipsePts(cx + 3, cy + 4, r, r * 0.97, 22), PALETTE.shadow, {
        opacity: 0.42,
        filter: false
      });
    }
    if (fill) waterWash(pts, fill, { opacity: opts.opacity ?? 0.9, offsetX: 1.2, offsetY: 1.0 });
    inkClosed(pts, { width: opts.width ?? 2.0, color: opts.stroke ?? PALETTE.ink, wobble: 0.65 });
  }

  /** Hand-drawn curved or multi-point arrow */
  function arrow(pts, opts = {}) {
    const {
      color = PALETTE.ink,
      width = 2.3,
      headSize = 13,
      dashed = false,
      curved = true
    } = opts;
    const pathPts = curved && pts.length >= 3 ? smoothCurve(pts, false, 4) : pts;
    if (dashed) {
      const sub = subdivide(pathPts, 10);
      for (let i = 0; i < sub.length - 1; i += 2) {
        inkStroke([sub[i], sub[i + 1]], { width, color, wobble: 0.55, overshoot: 0 });
      }
    } else {
      inkStroke(pathPts, { width, color, wobble: 0.75, overshoot: 0.5 });
    }
    const tip = pathPts[pathPts.length - 1];
    const prev = pathPts[Math.max(0, pathPts.length - 3)];
    const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
    const spread = 0.48;
    const left = [
      tip[0] - Math.cos(ang - spread) * headSize,
      tip[1] - Math.sin(ang - spread) * headSize
    ];
    const right = [
      tip[0] - Math.cos(ang + spread) * headSize,
      tip[1] - Math.sin(ang + spread) * headSize
    ];
    inkStroke([left, tip, right], { width: width * 0.95, color, wobble: 0.4, overshoot: 0.5 });
  }

  /** Parallel pen-hatching shading lines inside a rectangle */
  function hatchRect(x, y, w, h, opts = {}) {
    const { step = 8, color = PALETTE.inkSoft, width = 0.85, opacity = 0.45 } = opts;
    for (let sx = x + 6; sx < x + w + h - 6; sx += step * (0.85 + rand() * 0.3)) {
      if (rand() < 0.12) continue;
      const x0 = Math.max(x + 3, sx - h);
      const y0 = y + Math.min(h - 3, sx - x0);
      const x1 = Math.min(x + w - 3, sx);
      const y1 = y + Math.max(3, sx - x1);
      if (Math.hypot(x1 - x0, y1 - y0) > 5) {
        inkStroke(
          [
            [x0, y0],
            [x1, y1]
          ],
          { width, color, wobble: 0.35, overshoot: 0, opacity }
        );
      }
    }
  }

  /** Text helper */
  function label(x, y, str, opts = {}) {
    const {
      size = 20,
      anchor = 'middle',
      color = PALETTE.ink,
      font = 'hand',
      weight = 'normal',
      rotate = 0
    } = opts;
    const cls = font === 'serif' ? 'iw-serif' : font === 'mono' ? 'iw-mono' : 'iw-hand';
    const tr = rotate ? ` transform="rotate(${rotate} ${fmt(x)} ${fmt(y)})"` : '';
    const fw = weight !== 'normal' ? ` font-weight="${weight}"` : '';
    const lines = String(str).split('\n');
    if (lines.length === 1) {
      layers.push(
        `<text x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" font-size="${size}" fill="${color}" class="${cls}"${fw}${tr}>${escapeXml(
          str
        )}</text>`
      );
    } else {
      const lh = opts.lineHeight ?? Math.round(size * 1.18);
      const tspans = lines
        .map(
          (ln, idx) =>
            `<tspan x="${fmt(x)}" dy="${idx === 0 ? 0 : lh}">${escapeXml(ln)}</tspan>`
        )
        .join('');
      layers.push(
        `<text x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" font-size="${size}" fill="${color}" class="${cls}"${fw}${tr}>${tspans}</text>`
      );
    }
  }

  /** Pill tag with hand-drawn border */
  function badge(cx, cy, textStr, fill = PALETTE.washGold, opts = {}) {
    const size = opts.size ?? 17;
    const padX = opts.padX ?? 16;
    const w = opts.width ?? Math.max(66, textStr.length * (size * 0.54) + padX * 2);
    const h = opts.height ?? size + 16;
    card(cx - w / 2, cy - h / 2, w, h, {
      fill,
      radius: h / 2,
      shadow: opts.shadow ?? false,
      width: 1.7
    });
    label(cx, cy + size * 0.34, textStr, {
      size,
      color: opts.color ?? PALETTE.ink,
      font: opts.font ?? 'hand',
      weight: opts.weight ?? '700'
    });
  }

  /** Group wrapper for interactive/state-tagged diagram parts */
  function group(attrs, fn) {
    layers.push(`<g ${attrs}>`);
    fn();
    layers.push(`</g>`);
  }

  function raw(svgMarkup) {
    layers.push(svgMarkup);
  }

  /** Standard SVG defs for organic watercolour wash & paper grain */
  function defs() {
    return `<defs>
      <filter id="watercolor-wash" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="11" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="disp"/>
      </filter>
    </defs>`;
  }

  function build() {
    return defs() + layers.join('\n');
  }

  return {
    rand,
    inkStroke,
    inkClosed,
    waterWash,
    roundedRectPts,
    ellipsePts,
    card,
    disc,
    arrow,
    hatchRect,
    label,
    badge,
    group,
    raw,
    build
  };
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Reusable Storybook Doodle Icons for Cybersecurity Diagrams
 */
export const DOODLES = {
  /** Hand-drawn open ledger notebook with ruled lines */
  ledgerBook(sk, x, y, w, h, opts = {}) {
    const {
      cover = PALETTE.washTeal,
      title = 'PUBLIC LEDGER',
      entries = [],
      highlightIdx = -1,
      rejected = false,
      owner = ''
    } = opts;
    // Outer cover
    sk.card(x - 5, y - 5, w + 10, h + 10, { fill: cover, radius: 10, shadow: true, width: 2.2 });
    // Paper pages
    sk.card(x, y, w, h, {
      fill: rejected ? '#fde8e4' : PALETTE.washCream,
      radius: 7,
      shadow: false,
      width: 1.7
    });
    // Red margin rule
    sk.inkStroke(
      [
        [x + 22, y + 8],
        [x + 22, y + h - 8]
      ],
      { width: 1.1, color: PALETTE.washCoral, wobble: 0.4, overshoot: 0 }
    );
    // Header
    sk.label(x + w / 2 + 6, y + 24, title, {
      size: 15,
      font: 'mono',
      weight: '700',
      color: PALETTE.ink
    });
    sk.inkStroke(
      [
        [x + 10, y + 32],
        [x + w - 10, y + 32]
      ],
      { width: 1.2, color: PALETTE.inkSoft, wobble: 0.4, overshoot: 0 }
    );
    // Entries
    entries.forEach((line, idx) => {
      const ly = y + 54 + idx * 26;
      if (idx === highlightIdx) {
        const hlColor = rejected ? '#f7b7ad' : PALETTE.washGoldBright;
        sk.waterWash(sk.roundedRectPts(x + 8, ly - 16, w - 16, 22, 5), hlColor, { opacity: 0.85 });
      }
      sk.label(x + 28, ly, line, {
        size: 16,
        anchor: 'start',
        font: 'hand',
        weight: idx === highlightIdx ? '700' : 'normal',
        color: rejected && idx === highlightIdx ? PALETTE.washRed : PALETTE.ink
      });
    });
    if (rejected) {
      // Big red ink REJECTED cross
      sk.inkStroke(
        [
          [x + 18, y + 40],
          [x + w - 18, y + h - 18]
        ],
        { width: 4.2, color: PALETTE.washRed, wobble: 1.1 }
      );
      sk.inkStroke(
        [
          [x + w - 18, y + 40],
          [x + 18, y + h - 18]
        ],
        { width: 4.2, color: PALETTE.washRed, wobble: 1.1 }
      );
      sk.badge(x + w / 2, y + h - 16, 'FAKE! REJECTED', '#f7b7ad', {
        size: 14,
        color: PALETTE.washRed
      });
    }
    if (owner) {
      sk.badge(x + w / 2, y - 11, owner, PALETTE.washPaper || PALETTE.paperWarm, { size: 15 });
    }
  },

  /** Hand-drawn puffy comic thought cloud with the character's name inside */
  characterPin(sk, cx, cy, who, quip = '') {
    const meta = {
      plux: { bg: '#fdf0c4', tag: 'Plux', tailDir: -1 },
      charles: { bg: '#e6eff6', tag: 'Charles', tailDir: -1 },
      cooper: { bg: '#eef3d2', tag: 'Cooper', tailDir: 1 },
      todd: { bg: '#e3f2ec', tag: 'Todd', tailDir: -1 }
    }[who] || { bg: PALETTE.washCream, tag: who, tailDir: -1 };

    // 8 overlapping circular puffs arranged around an oval to form an authentic comic thought cloud
    const puffs = [
      { dx: 33, dy: 1, r: 16.5 },
      { dx: 22, dy: -11, r: 17.5 },
      { dx: 1, dy: -14, r: 19.5 },
      { dx: -21, dy: -11, r: 17.5 },
      { dx: -33, dy: 1, r: 16.5 },
      { dx: -21, dy: 11, r: 16.5 },
      { dx: 0, dy: 13, r: 18.5 },
      { dx: 21, dy: 11, r: 16.5 }
    ];

    // Sample the exact outer union boundary for the watercolour wash & shadow
    const sampleUnion = (ox, oy) => {
      const pts = [];
      const steps = 84;
      for (let i = 0; i < steps; i++) {
        const th = (i / steps) * Math.PI * 2;
        const ux = Math.cos(th);
        const uy = Math.sin(th);
        let bestT = 0;
        let bestIdx = 0;
        puffs.forEach((pf, idx) => {
          const b = pf.dx * ux + pf.dy * uy;
          const c = pf.dx * pf.dx + pf.dy * pf.dy - pf.r * pf.r;
          const disc = b * b - c;
          if (disc >= 0) {
            const t = b + Math.sqrt(disc);
            if (t > bestT) {
              bestT = t;
              bestIdx = idx;
            }
          }
        });
        pts.push({ x: ox + ux * bestT, y: oy + uy * bestT, idx: bestIdx });
      }
      return pts;
    };

    const samples = sampleUnion(cx, cy);
    const poly = samples.map((p) => [p.x, p.y]);
    const shadowPoly = samples.map((p) => [p.x + 3, p.y + 4]);

    const attr = quip ? `class="iw-hit" data-quip="${escapeXml(quip)}"` : '';
    sk.group(attr, () => {
      // Soft cloud shadow + off-register watercolour fill
      sk.waterWash(shadowPoly, PALETTE.shadow, {
        offsetX: 0,
        offsetY: 0,
        opacity: 0.4,
        filter: false
      });
      sk.waterWash(poly, meta.bg, {
        offsetX: 1.2,
        offsetY: 1.0,
        opacity: 0.95
      });

      // Draw each puff's outer visible arc individually so cusps stay crisp & hand-inked
      for (let idx = 0; idx < puffs.length; idx++) {
        const pf = puffs[idx];
        const owned = samples.filter((s) => s.idx === idx);
        if (owned.length < 2) continue;
        // Compute angular span around puff centre (cx + pf.dx, cy + pf.dy)
        const angles = owned.map((s) =>
          Math.atan2(s.y - (cy + pf.dy), s.x - (cx + pf.dx))
        );
        // Unwrap angles across -PI/PI seam
        for (let k = 1; k < angles.length; k++) {
          while (angles[k] - angles[k - 1] > Math.PI) angles[k] -= Math.PI * 2;
          while (angles[k] - angles[k - 1] < -Math.PI) angles[k] += Math.PI * 2;
        }
        // Sort in case wrap split index 0
        let aMin = Math.min(...angles);
        let aMax = Math.max(...angles);
        if (aMax - aMin > Math.PI * 1.5) {
          const shifted = angles.map((a) => (a < 0 ? a + Math.PI * 2 : a));
          aMin = Math.min(...shifted);
          aMax = Math.max(...shifted);
        }
        // Slight comic-inker tuck at cusps
        const pad = 0.11;
        const arcPts = [];
        const arcSteps = 10;
        for (let s = 0; s <= arcSteps; s++) {
          const a = aMin - pad + ((aMax - aMin + pad * 2) * s) / arcSteps;
          arcPts.push([
            cx + pf.dx + Math.cos(a) * pf.r,
            cy + pf.dy + Math.sin(a) * pf.r
          ]);
        }
        sk.inkStroke(arcPts, { width: 2.05, wobble: 0.35, overshoot: 0.6 });
      }

      // Two trailing thought-bubble dots below the cloud
      const dir = meta.tailDir;
      sk.disc(cx + dir * 13, cy + 36, 4.8, meta.bg, { shadow: true, width: 1.7 });
      sk.disc(cx + dir * 21, cy + 45, 2.9, meta.bg, { shadow: false, width: 1.5 });

      // Character's name centred inside the thought cloud
      sk.label(cx, cy + 7, meta.tag, {
        size: 20,
        font: 'hand',
        weight: '700',
        color: PALETTE.ink
      });
    });
  },

  /** Cryptographic brass key / private key */
  cryptoKey(sk, x, y, scale = 1) {
    sk.disc(x, y, 16 * scale, PALETTE.washGold, { shadow: true, width: 2.2 });
    sk.disc(x, y, 6 * scale, PALETTE.paper, { width: 1.6 });
    sk.inkStroke(
      [
        [x + 16 * scale, y],
        [x + 52 * scale, y]
      ],
      { width: 3.4 * scale }
    );
    sk.inkStroke(
      [
        [x + 38 * scale, y],
        [x + 38 * scale, y + 12 * scale]
      ],
      { width: 2.8 * scale }
    );
    sk.inkStroke(
      [
        [x + 48 * scale, y],
        [x + 48 * scale, y + 9 * scale]
      ],
      { width: 2.8 * scale }
    );
  },

  /** Wax hash seal for blockchain blocks */
  waxSeal(sk, cx, cy, r, code = '#8F3A') {
    const blobPts = sk.ellipsePts(cx, cy, r, r, 24, 0.08);
    sk.waterWash(blobPts, '#d15a4a', { opacity: 0.92 });
    sk.inkClosed(blobPts, { width: 1.9 });
    sk.disc(cx, cy, r * 0.74, null, { width: 1.1 });
    sk.label(cx, cy + 5, code, { size: 13, font: 'mono', weight: '700', color: '#fffdf7' });
  }
};

/**
 * Mounts an interactive diagram controller onto a container with:
 * - Mode / Step state machine
 * - Play all / Next step / Custom branch triggers
 * - Clickable [data-quip] speech bubbles that hop & pop
 * - Verifiable Logic & Statechart modal ("Show the Rules")
 */
export function mountInteractiveDiagram(cfg) {
  const {
    svgEl,
    statusEl,
    controlsEl,
    modeTabsEl,
    logicModalEl,
    states,
    initialState,
    renderState,
    rules = [],
    mermaidText = ''
  } = cfg;

  let currentId = initialState;
  let playTimer = null;

  function stopAutoPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
      updateButtons();
    }
  }

  function goTo(stateId) {
    if (!states[stateId]) return;
    currentId = stateId;
    const st = states[currentId];

    // Render fresh ink-and-wash SVG for this state
    svgEl.innerHTML = renderState(currentId, st);

    // Attach floating FX layer for pop-up quip bubbles
    const fx = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    fx.setAttribute('id', 'iw-fx-layer');
    svgEl.appendChild(fx);

    if (statusEl) {
      statusEl.innerHTML = `<span class="iw-step-pill">${st.tag || 'Diagram'}</span> ${st.caption}`;
    }

    if (modeTabsEl) {
      modeTabsEl.querySelectorAll('button[data-target]').forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.dataset.target === currentId ? 'true' : 'false');
      });
    }

    updateButtons();
  }

  function popBubble(svgX, svgY, text) {
    const fx = svgEl.querySelector('#iw-fx-layer');
    if (!fx) return;
    fx.innerHTML = '';
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'iw-pop-bubble');

    const lines = wrapText(text, 30);
    const boxW = Math.max(170, Math.min(340, Math.max(...lines.map((l) => l.length)) * 9.8 + 30));
    const boxH = lines.length * 22 + 22;
    const bx = Math.max(16, Math.min(960 - boxW - 16, svgX - boxW / 2));
    const by = svgY > boxH + 36 ? svgY - boxH - 26 : svgY + 34;
    const tailY = svgY > boxH + 36 ? by + boxH : by;
    const tailTipY = svgY > boxH + 36 ? by + boxH + 14 : by - 14;

    const sk = createSketchCanvas(77);
    sk.card(bx, by, boxW, boxH, { fill: '#fffdf7', radius: 12, shadow: true, width: 2.0 });
    sk.inkStroke(
      [
        [Math.max(bx + 18, Math.min(bx + boxW - 18, svgX - 8)), tailY],
        [svgX, tailTipY],
        [Math.max(bx + 22, Math.min(bx + boxW - 14, svgX + 8)), tailY]
      ],
      { width: 1.9, overshoot: 0 }
    );
    lines.forEach((ln, idx) => {
      sk.label(bx + boxW / 2, by + 25 + idx * 22, ln, { size: 17, font: 'hand', weight: '700' });
    });

    g.innerHTML = sk.build();
    fx.appendChild(g);
    setTimeout(() => {
      if (g.parentNode) g.remove();
    }, 3600);
  }

  // Click handler for interactive SVG elements
  svgEl.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-quip], [data-goto]');
    if (!hit) return;

    hit.classList.remove('iw-hop');
    void hit.getBoundingClientRect();
    hit.classList.add('iw-hop');

    if (hit.dataset.goto) {
      stopAutoPlay();
      goTo(hit.dataset.goto);
      return;
    }

    if (hit.dataset.quip) {
      const rect = hit.getBoundingClientRect();
      const svgRect = svgEl.getBoundingClientRect();
      const vb = svgEl.viewBox.baseVal;
      const scaleX = (vb.width || 960) / svgRect.width;
      const scaleY = (vb.height || 580) / svgRect.height;
      const cx = (rect.left + rect.width / 2 - svgRect.left) * scaleX;
      const cy = (rect.top - svgRect.top) * scaleY;
      popBubble(cx, cy, hit.dataset.quip);
    }
  });

  function updateButtons() {
    if (!controlsEl) return;
    controlsEl.innerHTML = '';
    const st = states[currentId];

    // Play sequence button
    if (cfg.sequence && cfg.sequence.length > 1) {
      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'iw-btn iw-btn-primary';
      playBtn.textContent = playTimer ? '⏸ Pause' : '▶ Play how it works';
      playBtn.onclick = () => {
        if (playTimer) {
          stopAutoPlay();
          return;
        }
        let idx = cfg.sequence.indexOf(currentId);
        if (idx === -1 || idx === cfg.sequence.length - 1) {
          idx = 0;
          goTo(cfg.sequence[0]);
        }
        playTimer = setInterval(() => {
          idx++;
          if (idx >= cfg.sequence.length) {
            stopAutoPlay();
            return;
          }
          goTo(cfg.sequence[idx]);
        }, 2800);
        updateButtons();
      };
      controlsEl.appendChild(playBtn);
    }

    // State-specific transition buttons
    (st.actions || []).forEach((act) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `iw-btn ${act.variant ? 'iw-btn-' + act.variant : ''}`;
      b.textContent = act.label;
      b.onclick = () => {
        stopAutoPlay();
        goTo(act.to);
      };
      controlsEl.appendChild(b);
    });

    // Logic / Rules drawer button
    if (rules.length && logicModalEl) {
      const ruleBtn = document.createElement('button');
      ruleBtn.type = 'button';
      ruleBtn.className = 'iw-btn iw-btn-ghost';
      ruleBtn.textContent = '⚙ Why you can’t fake it (Rules)';
      ruleBtn.onclick = () => {
        logicModalEl.hidden = false;
      };
      controlsEl.appendChild(ruleBtn);
    }
  }

  // Populate Logic Modal if present (with clickable hand-drawn statechart SVG + rules!)
  if (logicModalEl && rules.length) {
    const body = logicModalEl.querySelector('.iw-logic-body');
    if (body) {
      const stateIds = Object.keys(states);
      const flowSk = createSketchCanvas(303);
      const nodePos = {};
      const cols = Math.min(3, stateIds.length);
      stateIds.forEach((sid, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const nx = 32 + col * 205;
        const ny = 24 + row * 92;
        nodePos[sid] = { cx: nx + 88, cy: ny + 28, x: nx, y: ny, w: 176, h: 56 };
      });
      // Draw transition arrows between state boxes
      stateIds.forEach((sid) => {
        const from = nodePos[sid];
        (states[sid].actions || []).forEach((act) => {
          const to = nodePos[act.to];
          if (!from || !to || sid === act.to) return;
          flowSk.arrow(
            [
              [from.cx, from.cy],
              [(from.cx + to.cx) / 2, (from.cy + to.cy) / 2 - 10],
              [to.cx, to.cy]
            ],
            { color: PALETTE.inkSoft, width: 1.5, headSize: 8 }
          );
        });
      });
      // Draw clickable state boxes on top
      stateIds.forEach((sid, idx) => {
        const p = nodePos[sid];
        const shortTag = states[sid].tag ? states[sid].tag.split('·')[0].trim() : `State ${idx}`;
        flowSk.group(`class="iw-hit" data-modal-jump="${escapeXml(sid)}"`, () => {
          flowSk.card(p.x, p.y, p.w, p.h, {
            fill: sid === initialState ? PALETTE.washGoldBright : PALETTE.washCream,
            radius: 10,
            width: 1.9,
            shadow: true
          });
          flowSk.label(p.cx, p.y + 24, shortTag, { size: 13, font: 'mono', weight: '700' });
          flowSk.label(p.cx, p.y + 44, sid.replace(/_/g, ' '), {
            size: 15,
            color: PALETTE.accentRed || PALETTE.washRed
          });
        });
      });
      const rows = Math.ceil(stateIds.length / cols);
      const flowH = rows * 92 + 24;

      body.innerHTML = `
        <p style="margin:0 0 8px;font-family:var(--font-hand);font-size:1.05rem;color:var(--ink-muted);">
          Interactive State Machine — click any state box below to jump the diagram straight to it:
        </p>
        <svg viewBox="0 0 620 ${flowH}" style="width:100%;height:auto;background:#fffdf8;border:1.5px solid var(--border-ink);border-radius:10px;margin-bottom:12px;">
          ${flowSk.build()}
        </svg>
        <div class="iw-rules-list">
          ${rules
            .map(
              (r) => `
            <div class="iw-rule-item">
              <h4>${escapeXml(r.title)}</h4>
              <p>${escapeXml(r.plain)}</p>
              <p class="iw-rule-proof"><strong>What breaks if you remove it:</strong> ${escapeXml(r.proof)}</p>
            </div>`
            )
            .join('')}
        </div>
        ${
          mermaidText
            ? `<details class="iw-mmd-details">
                <summary>View underlying Mermaid statechart source (.mmd)</summary>
                <pre><code>${escapeXml(mermaidText)}</code></pre>
              </details>`
            : ''
        }
      `;
      body.querySelectorAll('[data-modal-jump]').forEach((node) => {
        node.addEventListener('click', () => {
          stopAutoPlay();
          goTo(node.dataset.modalJump);
          logicModalEl.hidden = true;
        });
      });
    }
    logicModalEl.querySelectorAll('[data-close-logic]').forEach((el) => {
      el.addEventListener('click', () => {
        logicModalEl.hidden = true;
      });
    });
  }

  goTo(initialState);
  return { goTo, stopAutoPlay };
}

function wrapText(str, maxChars) {
  const words = str.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxChars && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines;
}
