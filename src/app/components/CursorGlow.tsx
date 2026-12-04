import { useEffect, useRef, useState } from "react";

const COLORS = ["#46A5EC", "#37ACAC", "#7c3aed", "#a855f7", "#D6A22A", "#888888"];

function randomColor(current: string) {
  const options = COLORS.filter((c) => c !== current);
  return options[Math.floor(Math.random() * options.length)];
}

export function CursorGlow() {
  const pos = useRef({ x: -400, y: -400 });
  const divRef = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState(COLORS[0]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (divRef.current) {
        divRef.current.style.left = `${e.clientX}px`;
        divRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setColor((prev) => randomColor(prev));
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      ref={divRef}
      style={{
        position: "fixed",
        left: "-400px",
        top: "-400px",
        width: "135px",
        height: "135px",
        borderRadius: "50%",
        backgroundColor: color,
        filter: "blur(75px)",
        opacity: 0.15,
        pointerEvents: "none",
        zIndex: 9998,
        transform: "translate(-50%, -50%)",
        transition: "background-color 1.5s ease",
        willChange: "left, top",
      }}
    />
  );
}
