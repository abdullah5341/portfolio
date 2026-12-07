const words = [
  "Quantum Machine Learning",
  "Reliable Medical AI",
  "Uncertainty Quantification",
  ".NET & SQL Server",
  "Variational Circuits",
  "Angular · React · Next.js",
  "Calibration",
  "Trustworthy AI",
];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee relative overflow-hidden border-y border-border bg-surface/60 py-4">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-lg text-muted">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w}
            <span className="text-accent-3">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
