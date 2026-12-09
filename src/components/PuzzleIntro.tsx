"use client";

import { useEffect, useState, type CSSProperties } from "react";

const COLS = 8;
const ROWS = 6;

const GRADIENTS = [
  "from-white to-[#FEF3C7]",
  "from-[#FEF3C7] to-[#FDE68A]",
  "from-[#FFFBEB] to-[#FDE68A]",
  "from-[#FDE68A] to-[#FCD34D]",
  "from-white to-[#FDE68A]",
  "from-[#FEF3C7] to-white",
];

const DUST_COLORS = [
  "#FFFFFF",
  "#FFFBEB",
  "#FEF3C7",
  "#FDE68A",
  "#FCD34D",
  "#F59E0B",
];

interface PuzzlePiece {
  id: number;
  x: string;
  y: string;
  rot: string;
  delay: number;
  bg: string;
  hasRightTab: boolean;
  hasBottomTab: boolean;
}

interface DustParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  dx: string;
  dy: string;
  delay: number;
  duration: number;
  color: string;
}

const PIECES: PuzzlePiece[] = Array.from({ length: COLS * ROWS }, (_, index) => {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  const normX = col - (COLS - 1) / 2;
  const normY = row - (ROWS - 1) / 2;
  const distFromCenter = Math.hypot(normX, normY);
  const jitterX = ((index * 19) % 23) - 11;
  const jitterY = ((index * 23) % 23) - 11;

  return {
    id: index + 1,
    x: `${Math.round(normX * 32 + jitterX)}px`,
    y: `${Math.round(normY * 30 + jitterY)}px`,
    rot: `${((index * 17) % 36) - 18}deg`,
    delay: 260 + Math.round(distFromCenter * 85) + ((index * 13) % 90),
    bg: GRADIENTS[(col + row * 2) % GRADIENTS.length],
    hasRightTab: col < COLS - 1 && (col + row) % 2 === 0,
    hasBottomTab: row < ROWS - 1 && (col + row) % 2 === 1,
  };
});

const DUST: DustParticle[] = Array.from({ length: 24 }, (_, index) => {
  const angle = ((index * 67) % 360) * (Math.PI / 180);
  const distance = 55 + ((index * 29) % 120);

  return {
    id: index + 1,
    left: `${8 + ((index * 19) % 84)}%`,
    top: `${10 + ((index * 23) % 80)}%`,
    size: 4 + (index % 5),
    dx: `${Math.round(Math.cos(angle) * distance)}px`,
    dy: `${Math.round(Math.sin(angle) * distance - 24)}px`,
    delay: 300 + ((index * 27) % 520),
    duration: 1500 + ((index * 37) % 600),
    color: DUST_COLORS[index % DUST_COLORS.length],
  };
});

export function PuzzleIntro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 2700);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div className="grid h-full w-full grid-cols-8 grid-rows-6">
        {PIECES.map((piece) => {
          const style = {
            "--puzzle-x": piece.x,
            "--puzzle-y": piece.y,
            "--puzzle-rot": piece.rot,
            "--puzzle-delay": `${piece.delay}ms`,
          } as CSSProperties;

          return (
            <div
              key={piece.id}
              style={style}
              className={`animate-puzzle-out relative rounded-md border border-white/80 bg-gradient-to-br ${piece.bg}`}
            >
              {piece.hasRightTab && (
                <span className="absolute top-1/2 -right-2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white/85" />
              )}
              {piece.hasBottomTab && (
                <span className="absolute -bottom-2 left-1/2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-white/85" />
              )}
            </div>
          );
        })}
      </div>

      {DUST.map((particle) => {
        const style = {
          left: particle.left,
          top: particle.top,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          backgroundColor: particle.color,
          "--dust-x": particle.dx,
          "--dust-y": particle.dy,
          "--dust-delay": `${particle.delay}ms`,
          "--dust-duration": `${particle.duration}ms`,
        } as CSSProperties;

        return (
          <span
            key={particle.id}
            style={style}
            className="animate-puzzle-dust absolute rounded-full opacity-90"
          />
        );
      })}
    </div>
  );
}