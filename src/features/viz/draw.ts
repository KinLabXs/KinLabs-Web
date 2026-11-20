// Canvas 2D brand motifs ported from the Kin Labs v4 mockup.
import { pointer } from "@/features/motion/pointer";

export type OrbitMode = "ciclo" | "sol" | "luna";
export type VizKind = "hero" | "luna-c" | "sol-c" | OrbitMode | "pipe" | "chart" | "net" | "apps";

type Ctx = CanvasRenderingContext2D;

const W0 = "#f4f4f1";
const P = Math.PI;
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

let stars: { x: number; y: number; r: number; a: number; f: number; p: number }[] | null = null;

function drawStars(x: Ctx, W: number, H: number, t: number) {
  stars ??= Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() < 0.9 ? 1 : 1.6,
    a: 0.08 + Math.random() * 0.3,
    f: 0.5 + Math.random() * 2,
    p: Math.random() * 6,
  }));
  for (const s of stars) {
    x.fillStyle = `rgba(255,255,255,${s.a * (0.55 + 0.45 * Math.sin(t * s.f + s.p))})`;
    x.fillRect(s.x * W - pointer.mx * 6 * s.r, s.y * H - pointer.my * 6 * s.r, s.r, s.r);
  }
}

/** Places the orbit beside or above the hero copy (the canvas' next sibling). */
function drawHero(x: Ctx, c: HTMLCanvasElement, W: number, H: number, t: number, mode: OrbitMode) {
  drawStars(x, W, H, t);
  const cb = c.getBoundingClientRect();
  const tb = c.nextElementSibling?.getBoundingClientRect() ?? { top: cb.top + H, right: cb.left };
  const top = tb.top - cb.top;
  const tr = tb.right - cb.left;
  const K = 1.32;
  const Ra = (top - 96) / 2 / K;
  const Rb = Math.min((W - tr - 40) / 2 / K, (H - 140) / 2 / K);
  const cap = (r: number) => Math.max(30, Math.min(r, Math.min(W, H) * 0.22));
  let cx: number, cy: number, R: number;
  if (Rb >= Ra) {
    R = cap(Rb);
    cx = tr + (W - tr) / 2;
    cy = 70 + (H - 70) / 2;
  } else {
    R = cap(Ra);
    cx = W * (W > 700 ? 0.62 : 0.5);
    cy = 96 + R * K;
  }
  drawOrbit(x, t, mode, cx + pointer.mx * 14, cy + pointer.my * 10, R);
}

function drawOrbit(x: Ctx, t: number, mode: OrbitMode, cx: number, cy: number, R: number) {
  const lw = Math.max(1.6, R * 0.028);
  x.strokeStyle = W0;
  x.fillStyle = W0;
  x.lineWidth = lw;

  const sunIcon = (px: number, py: number, r: number) => {
    x.lineWidth = lw;
    x.beginPath();
    x.arc(px, py, r, 0, P * 2);
    x.stroke();
    for (let i = 0; i < 8; i++) {
      const an = t * 0.25 + (i * P) / 4;
      const p = 1 + 0.18 * Math.sin(t * 1.8 + i * 0.8);
      x.beginPath();
      x.moveTo(px + Math.cos(an) * r * 1.65, py + Math.sin(an) * r * 1.65);
      x.lineTo(px + Math.cos(an) * r * (1.65 + 0.75 * p), py + Math.sin(an) * r * (1.65 + 0.75 * p));
      x.stroke();
    }
  };
  // The crescent is carved with destination-out so it also works on transparent canvases.
  const moonIcon = (px: number, py: number, r: number, dir: number) => {
    x.beginPath();
    x.arc(px, py, r, 0, P * 2);
    x.fill();
    x.globalCompositeOperation = "destination-out";
    x.beginPath();
    x.arc(px + Math.cos(dir) * r * 0.5, py + Math.sin(dir) * r * 0.5, r * 0.84, 0, P * 2);
    x.fill();
    x.globalCompositeOperation = "source-over";
  };
  const spark = (px: number, py: number, sz: number) => {
    x.beginPath();
    x.moveTo(px, py - sz);
    x.quadraticCurveTo(px, py, px + sz * 0.8, py);
    x.quadraticCurveTo(px, py, px, py + sz);
    x.quadraticCurveTo(px, py, px - sz * 0.8, py);
    x.quadraticCurveTo(px, py, px, py - sz);
    x.fill();
  };
  const dot = (an: number) => {
    x.beginPath();
    x.arc(cx + Math.cos(an) * R, cy + Math.sin(an) * R, lw * 0.95, 0, P * 2);
    x.fill();
  };
  const pos = (an: number, rad: number) => [cx + Math.cos(an) * rad, cy + Math.sin(an) * rad];

  const sa = -P / 2 + t * 0.12 + pointer.mx * 0.18;
  const ma = sa + P;
  const center = mode === "sol" ? "sun" : mode === "luna" ? "moon" : null;
  const gaps = [
    [sa, center === "sun" ? 0.05 : 0.34],
    [sa + P / 2, 0.2],
    [ma, center === "moon" ? 0.05 : 0.36],
    [sa + P * 1.5, 0.2],
  ];
  for (let k = 0; k < 4; k++) {
    const [c0, h0] = gaps[k];
    const [c1, h1] = gaps[(k + 1) % 4];
    x.beginPath();
    x.arc(cx, cy, R, c0 + h0, (k === 3 ? c1 + P * 2 : c1) - h1);
    x.stroke();
  }
  [sa + P / 2, sa + P * 1.5].forEach((an) => {
    dot(an - 0.07);
    dot(an + 0.07);
  });
  if (center !== "sun") {
    const [px, py] = pos(sa, R);
    sunIcon(px, py, R * (center ? 0.09 : 0.11));
  }
  if (center !== "moon") {
    const mr = R * (center ? 0.1 : 0.13);
    const [px, py] = pos(ma, R);
    moonIcon(px, py, mr, ma + P);
    const [qx, qy] = pos(ma, R - mr * 2.3);
    spark(qx, qy, mr * (0.38 + 0.12 * Math.sin(t * 2.2)));
  }
  if (center === "sun") sunIcon(cx, cy, R * 0.26);
  if (center === "moon") {
    moonIcon(cx, cy, R * 0.4, -P / 2 + Math.sin(t * 0.3) * 0.25);
    spark(cx, cy - R * 0.62, R * (0.1 + 0.03 * Math.sin(t * 2.2)));
  }
}

function drawDiagram(x: Ctx, k: VizKind, W: number, H: number, t: number) {
  const S = Math.min(W, H);
  const line = (a: number) => (x.strokeStyle = `rgba(244,244,241,${a})`);
  const fdot = (px: number, py: number, r: number, a = 1) => {
    x.fillStyle = `rgba(244,244,241,${a})`;
    x.beginPath();
    x.arc(px, py, r, 0, P * 2);
    x.fill();
  };
  x.lineWidth = 1.4;

  if (k === "pipe") {
    const ys = [0.26, 0.5, 0.74];
    const mxp = W * 0.6, myp = H * 0.5, x0 = W * 0.1, x1 = W * 0.9;
    const bz = (y: number, u: number) => {
      const v = 1 - u;
      const p0 = [x0, H * y], p1 = [W * 0.38, H * y], p2 = [W * 0.42, myp], p3 = [mxp, myp];
      return [
        v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0],
        v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1],
      ];
    };
    line(0.22);
    ys.forEach((y) => {
      x.beginPath();
      x.moveTo(x0, H * y);
      x.bezierCurveTo(W * 0.38, H * y, W * 0.42, myp, mxp, myp);
      x.stroke();
      fdot(x0, H * y, 3, 0.5);
    });
    x.beginPath();
    x.moveTo(mxp, myp);
    x.lineTo(x1, myp);
    x.stroke();
    ys.forEach((y, i) => {
      for (let j = 0; j < 3; j++) {
        const u = (t * 0.22 + j / 3 + i * 0.11) % 1;
        const [px, py] = u < 0.72 ? bz(y, u / 0.72) : [mxp + ((x1 - mxp) * (u - 0.72)) / 0.28, myp];
        fdot(px, py, 2.6);
      }
    });
    x.lineWidth = 1.6;
    line(1);
    x.beginPath();
    x.arc(mxp, myp, S * 0.045, 0, P * 2);
    x.stroke();
    x.beginPath();
    x.arc(x1, myp, S * 0.025, 0, P * 2);
    x.stroke();
  } else if (k === "chart") {
    const l = W * 0.1, r = W * 0.9, tp = H * 0.2, bt = H * 0.8;
    line(0.08);
    for (let i = 0; i <= 4; i++) {
      const y = tp + ((bt - tp) * i) / 4;
      x.beginPath();
      x.moveTo(l, y);
      x.lineTo(r, y);
      x.stroke();
    }
    const N = 48;
    const f = (i: number) =>
      tp + (bt - tp) * (0.5 - 0.26 * Math.sin(i * 0.22 + t * 0.7) - 0.12 * Math.sin(i * 0.61 + t * 1.2) + 0.1 * Math.cos(i * 0.09 - t * 0.3));
    for (let i = 0; i < N; i += 3) {
      const px = l + ((r - l) * i) / (N - 1);
      line(0.14);
      x.beginPath();
      x.moveTo(px, bt);
      x.lineTo(px, f(i));
      x.stroke();
    }
    x.lineWidth = 1.6;
    line(1);
    x.beginPath();
    for (let i = 0; i < N; i++) {
      const px = l + ((r - l) * i) / (N - 1);
      if (i) x.lineTo(px, f(i));
      else x.moveTo(px, f(i));
    }
    x.stroke();
    const ly = f(N - 1);
    fdot(r, ly, 3.2);
    const pr = (t * 0.8) % 1;
    line(1 - pr);
    x.beginPath();
    x.arc(r, ly, 4 + pr * 14, 0, P * 2);
    x.stroke();
  } else if (k === "net") {
    const layers = [3, 5, 5, 2];
    const nodes = layers.map((n, li) =>
      Array.from({ length: n }, (_, j) => [
        W * (0.16 + (li * 0.68) / (layers.length - 1)),
        H * (0.5 + (j - (n - 1) / 2) * Math.min(0.17, 0.7 / n)),
      ]),
    );
    const edges: number[][][] = [];
    for (let li = 0; li < layers.length - 1; li++) nodes[li].forEach((a) => nodes[li + 1].forEach((b) => edges.push([a, b])));
    line(0.1);
    edges.forEach(([a, b]) => {
      x.beginPath();
      x.moveTo(a[0], a[1]);
      x.lineTo(b[0], b[1]);
      x.stroke();
    });
    edges.forEach(([a, b], e) => {
      if (hash(e) > 0.32) return;
      const u = (t * (0.35 + hash(e + 9) * 0.3) + hash(e + 3)) % 1;
      fdot(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 2.2, 0.9);
    });
    nodes.flat().forEach((n, i) => {
      x.fillStyle = "#000";
      x.beginPath();
      x.arc(n[0], n[1], S * 0.028, 0, P * 2);
      x.fill();
      line(0.55 + 0.45 * Math.sin(t * 1.5 + i));
      x.lineWidth = 1.5;
      x.stroke();
    });
  } else if (k === "apps") {
    const w = W * 0.46, h = H * 0.5;
    for (let i = 2; i >= 0; i--) {
      const ox = W * 0.5 - w / 2 + (i - 1) * W * 0.07;
      const oy = H * 0.5 - h / 2 + (i - 1) * -H * 0.08 + Math.sin(t * 0.9 + i * 1.3) * 5;
      x.fillStyle = "#000";
      x.beginPath();
      x.roundRect(ox, oy, w, h, 8);
      x.fill();
      line([1, 0.45, 0.22][i]);
      x.lineWidth = 1.4;
      x.stroke();
      if (i === 0) {
        [0, 1, 2].forEach((d) => fdot(ox + 14 + d * 10, oy + 13, 2.2, 0.6));
        line(0.15);
        x.beginPath();
        x.moveTo(ox, oy + 26);
        x.lineTo(ox + w, oy + 26);
        x.stroke();
        [0.62, 0.4, 0.52].forEach((ww, j) => {
          const p = Math.min(1, Math.max(0, ((t * 0.35) % 1.4) * 3 - j * 0.6));
          line(0.35);
          x.lineWidth = 5;
          x.beginPath();
          x.moveTo(ox + 16, oy + 46 + j * 16);
          x.lineTo(ox + 16 + (w - 32) * ww * p, oy + 46 + j * 16);
          x.stroke();
        });
      }
    }
  }
}

export function drawViz(c: HTMLCanvasElement, kind: VizKind, mode: OrbitMode, transparent: boolean, t: number) {
  const W = c.clientWidth, H = c.clientHeight;
  if (!W || !H) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) {
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
  }
  const x = c.getContext("2d");
  if (!x) return;
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (transparent) x.clearRect(0, 0, W, H);
  else {
    x.fillStyle = "#000";
    x.fillRect(0, 0, W, H);
  }
  x.lineCap = "round";
  x.lineJoin = "round";

  if (kind === "hero") drawHero(x, c, W, H, t, mode);
  else if (kind === "luna-c" || kind === "sol-c") {
    drawStars(x, W, H, t);
    drawOrbit(x, t, kind === "luna-c" ? "luna" : "sol", W / 2, H * 0.42, Math.min(W, H) * 0.22);
  } else if (kind === "sol" || kind === "luna" || kind === "ciclo") drawOrbit(x, t, kind, W / 2, H / 2, Math.min(W, H) * 0.3);
  else drawDiagram(x, kind, W, H, t);
}
