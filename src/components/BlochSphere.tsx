"use client";

import { useEffect, useRef } from "react";

const R = 120;
const C = 150;
const TILT = (24 * Math.PI) / 180;

/** Animated Bloch sphere: a qubit state vector precessing with a wandering polar angle. */
export default function BlochSphere() {
  const trail = useRef<SVGPolylineElement>(null);
  const vec = useRef<SVGLineElement>(null);
  const tip = useRef<SVGCircleElement>(null);
  const tipGlow = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts: string[] = [];
    let raf = 0;

    const project = (theta: number, phi: number) => {
      const X = Math.sin(theta) * Math.cos(phi);
      const Y = Math.sin(theta) * Math.sin(phi);
      const Z = Math.cos(theta);
      return {
        x: C + R * X,
        y: C - R * (Z * Math.cos(TILT) - Y * Math.sin(TILT)),
        depth: Y,
      };
    };

    const frame = (t: number) => {
      const phi = t / 900;
      const theta = Math.PI / 2 + 0.95 * Math.sin(t / 2600);
      const p = project(theta, phi);

      vec.current?.setAttribute("x2", p.x.toFixed(1));
      vec.current?.setAttribute("y2", p.y.toFixed(1));
      for (const el of [tip.current, tipGlow.current]) {
        el?.setAttribute("cx", p.x.toFixed(1));
        el?.setAttribute("cy", p.y.toFixed(1));
      }
      pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      if (pts.length > 70) pts.shift();
      trail.current?.setAttribute("points", pts.join(" "));

      if (!reduce) raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const ry = R * Math.sin(TILT);

  return (
    <svg
      viewBox="0 0 300 300"
      className="h-auto w-full max-w-[340px]"
      role="img"
      aria-label="Animated Bloch sphere showing a qubit state vector"
    >
      <defs>
        <radialGradient id="sphere" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#22d3ee" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.02" />
        </radialGradient>
        <linearGradient id="trail" x1="0" x2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>

      <circle cx={C} cy={C} r={R} fill="url(#sphere)" stroke="#a78bfa" strokeOpacity="0.45" />
      <ellipse cx={C} cy={C} rx={R} ry={ry} fill="none" stroke="#22d3ee" strokeOpacity="0.4" />
      <ellipse cx={C} cy={C} rx={R * 0.38} ry={R} fill="none" stroke="#a78bfa" strokeOpacity="0.22" strokeDasharray="3 4" />

      {/* axes */}
      <line x1={C} y1={C - R - 14} x2={C} y2={C + R + 14} stroke="#f1effa" strokeOpacity="0.25" />
      <line x1={C - R - 10} y1={C + 4} x2={C + R + 10} y2={C - 4} stroke="#f1effa" strokeOpacity="0.15" strokeDasharray="2 4" />
      <text x={C + 8} y={C - R - 16} fill="#f1effa" fillOpacity="0.8" fontSize="13" fontFamily="var(--font-geist-mono)">|0⟩</text>
      <text x={C + 8} y={C + R + 26} fill="#f1effa" fillOpacity="0.8" fontSize="13" fontFamily="var(--font-geist-mono)">|1⟩</text>

      <polyline ref={trail} fill="none" stroke="url(#trail)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line ref={vec} x1={C} y1={C} x2={C} y2={C - R} stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      <circle ref={tipGlow} r="9" fill="#fbbf24" fillOpacity="0.25" cx={C} cy={C - R} />
      <circle ref={tip} r="4.5" fill="#fbbf24" cx={C} cy={C - R} />
      <circle cx={C} cy={C} r="2.5" fill="#f1effa" />
    </svg>
  );
}
