import { useEffect, useRef } from 'react';

/**
 * "Latent lattice" — a drifting point cloud that keeps finding and losing its
 * own structure: edges are drawn only between neighbours inside a distance
 * threshold, so the mesh continuously forms and dissolves.
 *
 * Deliberately Canvas 2D with a hand-rolled perspective projection rather than
 * three.js. The scene is points and lines; WebGL bought nothing here and cost
 * ~128 kB gzipped. This is ~2 kB and gives finer control over depth fade.
 */

const LINK_DIST = 148;
const FOCAL = 620;

/* The lattice drifts slowly, so 60fps buys nothing perceptible and the O(n²)
   neighbour search is the single most expensive thing on the page. Run at
   30fps and only rebuild the edge graph every third rendered frame — points
   move well under a pixel in that time. */
const FRAME_MS = 1000 / 30;
const LINK_REBUILD_EVERY = 3;

export default function HeroScene({ quality = 'high' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const count = quality === 'high' ? 58 : 30;
    /* Capped at 1.25 rather than 2: this is a soft, low-contrast glow behind
       body copy, so retina resolution is imperceptible here and costs ~2.5x
       the fill rate on a full-viewport canvas. */
    const dpr = Math.min(devicePixelRatio || 1, quality === 'high' ? 1.25 : 1);

    let w = 0;
    let h = 0;
    let running = true;
    let frame = 0;

    const nodes = Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 620,
      z: (Math.random() - 0.5) * 620,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      vz: (Math.random() - 0.5) * 0.18,
    }));

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (event) => {
      pointer.tx = (event.clientX / innerWidth - 0.5) * 0.35;
      pointer.ty = (event.clientY / innerHeight - 0.5) * 0.22;
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    // Don't burn frames when scrolled past or on a hidden tab.
    let onScreen = true;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    io.observe(canvas);
    const onVisibility = () => {
      running = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);
    addEventListener('pointermove', onPointerMove, { passive: true });

    const projected = new Array(count);
    let angle = 0;
    let last = performance.now();
    let tick = 0;
    let edges = [];

    const draw = (now) => {
      frame = requestAnimationFrame(draw);
      if (!running || !onScreen || w === 0) return;

      const elapsed = now - last;
      if (elapsed < FRAME_MS) return;
      const dt = Math.min(elapsed / 16.667, 3);
      last = now;
      tick += 1;

      angle += 0.0009 * dt;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const cos = Math.cos(angle + pointer.x);
      const sin = Math.sin(angle + pointer.x);
      const cx = w * 0.66;
      const cy = h * 0.5;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < count; i += 1) {
        const n = nodes[i];

        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.z += n.vz * dt;
        if (n.x < -450 || n.x > 450) n.vx *= -1;
        if (n.y < -310 || n.y > 310) n.vy *= -1;
        if (n.z < -310 || n.z > 310) n.vz *= -1;

        // Yaw, then a small pitch driven by the pointer.
        const rx = n.x * cos - n.z * sin;
        const rz = n.x * sin + n.z * cos;
        const ry = n.y + rz * pointer.y;

        const scale = FOCAL / (FOCAL + rz + 340);
        projected[i] = {
          sx: cx + rx * scale,
          sy: cy + ry * scale,
          scale,
        };
      }

      // Rebuild the neighbour graph occasionally; draw it with current
      // coordinates every frame so nothing visibly lags.
      if (tick % LINK_REBUILD_EVERY === 1 || edges.length === 0) {
        edges = [];
        for (let i = 0; i < count; i += 1) {
          const a = projected[i];
          for (let j = i + 1; j < count; j += 1) {
            const b = projected[j];
            const dx = a.sx - b.sx;
            const dy = a.sy - b.sy;
            const d2 = dx * dx + dy * dy;
            if (d2 <= LINK_DIST * LINK_DIST) edges.push(i, j);
          }
        }
      }

      // Edges, faded by both distance and depth.
      ctx.lineWidth = 1;
      for (let e = 0; e < edges.length; e += 2) {
        const a = projected[edges[e]];
        const b = projected[edges[e + 1]];
        const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d > LINK_DIST) continue;
        const falloff = 1 - d / LINK_DIST;
        ctx.strokeStyle = `rgba(199, 178, 122, ${(falloff * 0.28 * (a.scale + b.scale)) / 2})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Nodes — nearer points read brighter and larger.
      for (let i = 0; i < count; i += 1) {
        const p = projected[i];
        ctx.fillStyle = `rgba(227, 211, 164, ${Math.min(p.scale * 0.8, 0.9)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(p.scale * 1.7, 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      removeEventListener('pointermove', onPointerMove);
    };
  }, [quality]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
