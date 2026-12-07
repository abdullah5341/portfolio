const wires = [60, 110, 160];

type Gate = { x: number; y: number; label: string };
const gates: Gate[] = [
  { x: 90, y: 60, label: "RY" },
  { x: 90, y: 110, label: "RY" },
  { x: 90, y: 160, label: "RY" },
  { x: 290, y: 60, label: "RZ" },
  { x: 290, y: 160, label: "RZ" },
  { x: 400, y: 110, label: "RX" },
];

/** Decorative variational quantum circuit: encode, entangle, rotate, measure. */
export default function CircuitDiagram() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-auto w-full"
      role="img"
      aria-label="Variational quantum circuit: data encoding, entanglement, trainable rotations, measurement"
      fontFamily="var(--font-geist-mono)"
    >
      {wires.map((y, i) => (
        <g key={y}>
          <text x="6" y={y + 4} fontSize="12" fill="#a39fbd">q{i}</text>
          <line x1="34" y1={y} x2="500" y2={y} stroke="#a78bfa" strokeOpacity="0.55" className="wire" />
        </g>
      ))}

      {/* entanglement */}
      {[
        { x: 190, a: 60, b: 110 },
        { x: 190, a: 110, b: 160 },
        { x: 345, a: 60, b: 160 },
      ].map((c, i) => (
        <g key={i}>
          <line x1={c.x} y1={c.a} x2={c.x} y2={c.b} stroke="#22d3ee" strokeWidth="1.5" />
          <circle cx={c.x} cy={c.a} r="4.5" fill="#22d3ee" />
          <circle cx={c.x} cy={c.b} r="9" fill="#07060d" stroke="#22d3ee" strokeWidth="1.5" />
          <line x1={c.x - 9} y1={c.b} x2={c.x + 9} y2={c.b} stroke="#22d3ee" />
          <line x1={c.x} y1={c.b - 9} x2={c.x} y2={c.b + 9} stroke="#22d3ee" />
        </g>
      ))}

      {gates.map((g, i) => (
        <g key={i}>
          <rect x={g.x - 17} y={g.y - 15} width="34" height="30" rx="6" fill="#17142a" stroke="#a78bfa" strokeOpacity="0.8" />
          <text x={g.x} y={g.y + 4} textAnchor="middle" fontSize="12" fill="#f1effa">{g.label}</text>
        </g>
      ))}

      {/* measurement */}
      {wires.map((y) => (
        <g key={y}>
          <rect x="478" y={y - 15} width="34" height="30" rx="6" fill="#17142a" stroke="#fbbf24" strokeOpacity="0.85" />
          <path d={`M486 ${y + 6} A 9 9 0 0 1 504 ${y + 6}`} fill="none" stroke="#fbbf24" />
          <line x1="495" y1={y + 6} x2="502" y2={y - 5} stroke="#fbbf24" />
        </g>
      ))}

      {/* stage labels */}
      <g fontSize="10.5" fill="#a39fbd" textAnchor="middle" letterSpacing="0.08em">
        <text x="90" y="204">ENCODE</text>
        <text x="190" y="204">ENTANGLE</text>
        <text x="318" y="204">TRAIN θ</text>
        <text x="495" y="204">MEASURE</text>
      </g>
    </svg>
  );
}
