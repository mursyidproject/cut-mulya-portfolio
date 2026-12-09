"use client";

import type { CSSProperties } from "react";

interface PetalBurstProps {
  delaySec?: number;
}

const PETALS = [
  { left: "8%", top: "4%", driftX: "44px", rot: "165deg", duration: "4.8s", offset: 0, size: 14, tint: "from-[#FDA4AF] to-[#FFE4E6]" },
  { left: "16%", top: "10%", driftX: "-34px", rot: "-140deg", duration: "5.4s", offset: 0.14, size: 12, tint: "from-[#FDE68A] to-[#FFF1F2]" },
  { left: "25%", top: "3%", driftX: "52px", rot: "190deg", duration: "5.1s", offset: 0.26, size: 15, tint: "from-[#FECDD3] to-[#FEF3C7]" },
  { left: "34%", top: "12%", driftX: "-42px", rot: "-155deg", duration: "5.6s", offset: 0.08, size: 13, tint: "from-[#FCD34D] to-[#FFE4E6]" },
  { left: "44%", top: "5%", driftX: "38px", rot: "145deg", duration: "4.9s", offset: 0.22, size: 14, tint: "from-[#FDA4AF] to-[#FFFBEB]" },
  { left: "54%", top: "9%", driftX: "-48px", rot: "-175deg", duration: "5.5s", offset: 0.12, size: 12, tint: "from-[#FDE68A] to-[#FECDD3]" },
  { left: "63%", top: "4%", driftX: "46px", rot: "155deg", duration: "5.2s", offset: 0.3, size: 15, tint: "from-[#FECDD3] to-[#FFF1F2]" },
  { left: "72%", top: "11%", driftX: "-36px", rot: "-150deg", duration: "5.7s", offset: 0.18, size: 13, tint: "from-[#FCD34D] to-[#FEF3C7]" },
  { left: "81%", top: "6%", driftX: "40px", rot: "170deg", duration: "5.0s", offset: 0.24, size: 14, tint: "from-[#FDA4AF] to-[#FEF3C7]" },
  { left: "89%", top: "8%", driftX: "-44px", rot: "-165deg", duration: "5.3s", offset: 0.1, size: 12, tint: "from-[#FDE68A] to-[#FFE4E6]" },
];

export function PetalBurst({ delaySec = 0 }: PetalBurstProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {PETALS.map((petal, idx) => {
        const style = {
          left: petal.left,
          top: petal.top,
          width: `${petal.size}px`,
          height: `${Math.round(petal.size * 0.72)}px`,
          "--drift-x": petal.driftX,
          "--petal-rot": petal.rot,
          "--petal-duration": petal.duration,
          "--petal-delay": `${(delaySec + petal.offset).toFixed(2)}s`,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className={`animate-petal-scatter absolute rounded-tl-full rounded-br-full rounded-tr-sm rounded-bl-sm bg-gradient-to-br ${petal.tint} opacity-0`}
          />
        );
      })}
    </div>
  );
}