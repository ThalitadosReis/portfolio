import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  once = true,
  amount = 0.2,
  scaleX = false,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [settled, setSettled] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      setIsVisible(true);
      return undefined;
    }

    const node = ref.current;

    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setIsVisible(false);
          setSettled(false);
        }
      },
      { threshold: amount },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [amount, once, prefersReduced]);

  const getTransform = () => {
    if (prefersReduced) return "none";
    if (scaleX) return isVisible ? "scaleX(1)" : "scaleX(0)";
    return `translate3d(0, ${isVisible ? 0 : y}px, 0)`;
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transitionDelay: prefersReduced ? "0s" : `${delay}s`,
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transformOrigin: scaleX ? "left center" : undefined,
        // reduced motion keeps a short fade but drops all movement
        transition: prefersReduced
          ? "opacity 0.2s ease"
          : "opacity 0.45s var(--ease-out), transform 0.55s var(--ease-out)",
        // only promote to a layer while the element is still animating in
        willChange: isVisible && settled ? undefined : "opacity, transform",
      }}
      onTransitionEnd={(e) => {
        if (
          e.target === e.currentTarget &&
          isVisible &&
          (prefersReduced || e.propertyName === "transform")
        )
          setSettled(true);
      }}
    >
      {children}
    </div>
  );
}
