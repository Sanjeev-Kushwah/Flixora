"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let glowX = 0, glowY = 0;
    let animFrame: number;

    const updateMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`;
        dotRef.current.style.top = `${mouseY}px`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      glowX += (mouseX - glowX) * 0.06;
      glowY += (mouseY - glowY) * 0.06;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }
      if (glowRef.current) {
        glowRef.current.style.left = `${glowX}px`;
        glowRef.current.style.top = `${glowY}px`;
      }

      animFrame = requestAnimationFrame(animate);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest("a, button, [role='button'], input, .movie-card, label, select");
      setIsHovering(!!isInteractive);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", updateMouse, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    animFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", updateMouse);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <div className="custom-cursor hidden md:block" aria-hidden="true">
      {/* Glow orb */}
      <div
        ref={glowRef}
        className="cursor-glow fixed pointer-events-none"
        style={{ zIndex: 99997 }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="cursor-ring fixed pointer-events-none"
        style={{
          zIndex: 99998,
          width: isHovering ? "56px" : isClicking ? "28px" : "36px",
          height: isHovering ? "56px" : isClicking ? "28px" : "36px",
          borderColor: isHovering ? "rgba(245, 158, 11, 0.8)" : "rgba(245, 158, 11, 0.6)",
          transition: "width 0.25s ease, height 0.25s ease, border-color 0.25s ease",
        }}
      />
      {/* Dot */}
      <div
        ref={dotRef}
        className="cursor-dot fixed pointer-events-none"
        style={{
          zIndex: 99999,
          width: isClicking ? "4px" : isHovering ? "10px" : "8px",
          height: isClicking ? "4px" : isHovering ? "10px" : "8px",
          backgroundColor: isHovering ? "#fcd34d" : "#f59e0b",
          transition: "width 0.15s ease, height 0.15s ease, background-color 0.15s ease",
        }}
      />
    </div>
  );
}
