"use client";

import { useEffect, useRef } from "react";

// Site-wide dot-and-ring cursor for mouse users. The dot tracks the pointer exactly and the
// ring eases after it; the ring grows over interactive elements and shows a label for
// anything marked with data-cursor="<label>".
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches || !ring.current || !dot.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    const target = { x: -100, y: -100 }, eased = { x: -100, y: -100 };
    let frame = 0;
    const tick = () => {
      eased.x += (target.x - eased.x) * (reduced ? 1 : .18);
      eased.y += (target.y - eased.y) * (reduced ? 1 : .18);
      ring.current!.style.transform = `translate3d(${eased.x}px, ${eased.y}px, 0)`;
      frame = Math.abs(target.x - eased.x) + Math.abs(target.y - eased.y) > .1 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX; target.y = event.clientY;
      dot.current!.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      root.classList.add("cursor-visible");
      const hit = (event.target as Element | null)?.closest?.("[data-cursor], a, button, [role=button], label, select, summary, input[type=checkbox], input[type=radio]");
      const text = hit?.closest("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      root.classList.toggle("cursor-hover", !!hit);
      root.classList.toggle("cursor-label", !!text);
      if (label.current && label.current.textContent !== text) label.current.textContent = text;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => root.classList.remove("cursor-visible");
    const onDown = () => root.classList.add("cursor-down");
    const onUp = () => root.classList.remove("cursor-down");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.classList.remove("has-custom-cursor", "cursor-visible", "cursor-hover", "cursor-label", "cursor-down");
    };
  }, []);

  return <div className="custom-cursor" aria-hidden="true">
    <div ref={ring} className="custom-cursor-ring"><span ref={label} /></div>
    <div ref={dot} className="custom-cursor-dot" />
  </div>;
}
