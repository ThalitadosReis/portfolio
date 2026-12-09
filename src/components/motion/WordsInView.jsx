import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";

// Section-title reveal: each word rises out of a mask, staggered, once, when
// the title scrolls into view. The words stay real text, so screen readers read
// the title normally. Shows instantly with prefers-reduced-motion.
export default function WordsInView({ text, step = 0.05 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced]);

  const visible = prefersReduced || shown;
  const words = text.split(" ");

  return (
    <span ref={ref} className="block">
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pt-[0.12em] -mt-[0.12em] pb-[0.14em] -mb-[0.14em]"
        >
          <span
            className="inline-block"
            style={{
              transform: visible
                ? "translate3d(0,0,0)"
                : "translate3d(0,110%,0)",
              transition: prefersReduced
                ? "none"
                : `transform 0.6s var(--ease-out) ${i * step}s`,
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
