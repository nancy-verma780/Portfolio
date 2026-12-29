/** An isometric "system" drawn in SVG: code, APIs, data and git wired to a centre point, with light running along the wires. */

// Isometric projection: grid units to screen.
const p = (x: number, y: number, z = 0) => [720 + (x - y) * 52, 140 + (x + y) * 30 - z] as const;
const pts = (list: (readonly [number, number])[]) => list.map((v) => v.join(",")).join(" ");

function Block({ x, y, w, d, h, label, lift = 0 }: { x: number; y: number; w: number; d: number; h: number; label: string; lift?: number }) {
  const z = lift + h;
  const top = [p(x, y, z), p(x + w, y, z), p(x + w, y + d, z), p(x, y + d, z)];
  const left = [p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, lift), p(x, y + d, lift)];
  const right = [p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, lift), p(x + w, y, lift)];
  const [cx, cy] = p(x + w / 2, y + d / 2, z);
  return (
    <g className="float">
      <polygon points={pts(left)} fill="#0f2350" stroke="#3385ff" strokeOpacity=".55" />
      <polygon points={pts(right)} fill="#0a1838" stroke="#3385ff" strokeOpacity=".55" />
      <polygon points={pts(top)} fill="url(#top)" stroke="#7dbeff" />
      <text x={cx} y={cy + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill="#eef3fc" fontFamily="ui-monospace, monospace">{label}</text>
    </g>
  );
}

const wire = (...c: [number, number][]) => "M" + c.map(([x, y]) => p(x, y).join(" ")).join(" L");
// Every wire starts at the centre, so whatever sits there looks plugged in.
const wires = [
  wire([4, 4], [-3, 4], [-3, 3.3]),
  wire([4, 4], [4, -3], [3.3, -3]),
  wire([4, 4], [4.6, 4], [4.6, 11]),
  wire([4, 4], [4, 4.6], [11, 4.6]),
];

export function TechScene({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="290 50 860 660" className={className}>
      <defs>
        <linearGradient id="top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d4ed8" />
          <stop offset="1" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <g stroke="#3385ff" strokeOpacity=".16" fill="none">
        {Array.from({ length: 19 }, (_, i) => i - 5).map((i) => (
          <path key={i} d={wire([i, -5], [i, 13]) + " " + wire([-5, i], [13, i])} />
        ))}
      </g>
      {wires.map((d, i) => (
        <g key={d} fill="none">
          <path d={d} stroke="#3385ff" strokeOpacity=".5" strokeWidth="2" />
          <path d={d} className="pulse" style={{ animationDelay: `${i * -0.7}s` }} stroke="#4fe0c2" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
      <Block x={-3.8} y={2.5} w={1.6} d={1.6} h={34} label="</>" lift={14} />
      <Block x={2.5} y={-3.8} w={1.6} d={1.6} h={60} label="API" />
      <Block x={3.8} y={10.2} w={1.6} d={1.6} h={44} label="DB" />
      <Block x={10.2} y={3.8} w={1.6} d={1.6} h={30} label="git" lift={10} />
    </svg>
  );
}
