/**
 * A deterministic "signature" plate for each project.
 *
 * There are no real product screenshots in this repo, and inventing mockups
 * would misrepresent the work. Instead each project gets a generated schematic
 * derived from its id — stable across reloads, distinct per project, and
 * honest about being a graphic rather than a UI capture.
 */

/** xmutable 32-bit hash → deterministic PRNG seed. */
function seedFrom(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function ProjectSignature({ id, className = '' }) {
  const next = rng(seedFrom(id));
  const cols = 6;
  const rows = 4;

  const nodes = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (next() > 0.42) {
        nodes.push({
          x: 20 + c * 32 + (next() - 0.5) * 12,
          y: 18 + r * 30 + (next() - 0.5) * 12,
          r: 1.1 + next() * 2.4,
        });
      }
    }
  }

  const edges = [];
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < 46) edges.push([nodes[i], nodes[j], d]);
    }
  }

  const gid = `sig-${id}`;

  return (
    <svg
      viewBox="0 0 220 140"
      className={className}
      role="img"
      aria-label={`Generated schematic for ${id}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C7B27A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C7B27A" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {edges.map(([a, b, d], i) => (
        <line
          key={`e${i}`}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke="#C7B27A"
          strokeWidth="0.5"
          strokeOpacity={0.34 - (d / 46) * 0.22}
        />
      ))}

      {nodes.map((n, i) => (
        <circle key={`n${i}`} cx={n.x} cy={n.y} r={n.r} fill={`url(#${gid})`} />
      ))}
    </svg>
  );
}
