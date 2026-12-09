import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";

// Hero headline words rise out of a mask one after another.
// Honours prefers-reduced-motion (words are simply shown).
export default function WordReveal({ children, delay = 0, className = "" }) {
  const [shown, setShown] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, [prefersReduced]);

  const visible = prefersReduced || shown;

  return (
    <span
      className={`inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] ${className}`}
    >
      <span
        className="inline-block"
        style={{
          transform: visible ? "translate3d(0,0,0)" : "translate3d(0,105%,0)",
          transition: prefersReduced
            ? "none"
            : `transform 0.9s var(--ease-out) ${delay}s`,
          willChange: prefersReduced ? undefined : "transform",
        }}
      >
        {children}
      </span>
    </span>
  );
}
