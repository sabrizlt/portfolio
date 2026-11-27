import React, { useEffect, useRef } from "react";

/*
 * Puntatore: un quadratino rosso preciso e un anello che lo segue con un leggero ritardo.
 * Sui link l'anello si allarga; sui progetti diventa un cerchio rosso con la scritta del data-cursor.
 * Su telefono e tablet resta il puntatore normale.
 */
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const text = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, frame = 0;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!frame) frame = requestAnimationFrame(follow);
    };
    const follow = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(follow) : 0;
    };
    const over = (e) => {
      const label = e.target.closest?.("[data-cursor]");
      const link = e.target.closest?.("a, button");
      const el = ring.current;
      el.classList.toggle("is-label", !!label);
      el.classList.toggle("is-link", !label && !!link);
      text.current.textContent = label ? label.dataset.cursor : "";
    };
    const down = () => ring.current.classList.add("is-down");
    const up = () => ring.current.classList.remove("is-down");
    const leave = () => document.documentElement.classList.add("cursor-out");
    const enter = () => document.documentElement.classList.remove("cursor-out");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden>
      <div ref={ring} className="cursor-ring">
        <span ref={text} className="cursor-text" />
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
