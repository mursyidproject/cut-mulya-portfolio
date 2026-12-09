"use client";

import { useEffect, useRef, useState } from "react";

export function CursorTrail() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const isClickable = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select")
      );
      setInteractive(isClickable);
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);
    const handleMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };
    const handleMouseEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const ringSize = pressed ? 24 : interactive ? 44 : 32;
  const dotSize = pressed ? 5 : interactive ? 8 : 6;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      {/* Cincin pendaran lembut yang mengejar */}
      <div
        ref={ringRef}
        style={{
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
        }}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200 ease-out ${
          interactive
            ? "border-[#D97706]/80 bg-[#FEF3C7]/25 shadow-[0_0_18px_rgba(245,158,11,0.25)]"
            : "border-[#BE185D]/40 bg-gradient-to-tr from-[#FFF1F2]/15 to-[#FEF3C7]/20"
        }`}
      />

      {/* Titik inti presisi */}
      <div
        ref={dotRef}
        style={{
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
        }}
        className="fixed top-0 left-0 rounded-full bg-gradient-to-tr from-[#BE185D] to-[#F59E0B] shadow-[0_0_10px_rgba(217,119,6,0.45)] transition-[width,height,opacity] duration-150 ease-out"
      />
    </div>
  );
}