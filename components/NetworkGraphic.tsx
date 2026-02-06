"use client";

import React from "react";

export function NetworkGraphic({ className }: { className?: string }) {
  // Simple SVG network placeholder; replace with your real component anytime.
  return (
    <svg
      className={className}
      viewBox="0 0 800 800"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Network graphic"
    >
      <defs>
        <radialGradient id="g" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <rect width="800" height="800" fill="url(#g)" />
      {[
        [160, 210], [310, 160], [520, 210], [610, 360], [500, 520], [300, 560], [180, 420], [400, 360],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="10" fill="rgba(255,255,255,0.55)" />
          <circle cx={x} cy={y} r="22" fill="rgba(255,255,255,0.08)" />
        </g>
      ))}
      {[
        [160,210,310,160],[310,160,520,210],[520,210,610,360],[610,360,500,520],
        [500,520,300,560],[300,560,180,420],[180,420,160,210],[310,160,400,360],
        [400,360,500,520],[400,360,180,420],[400,360,610,360],
      ].map(([x1,y1,x2,y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
      ))}
      <circle cx="400" cy="360" r="120" fill="rgba(56,189,248,0.06)" />
    </svg>
  );
}
