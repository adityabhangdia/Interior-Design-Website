import { useEffect, useRef, useState } from "react";

/**
 * Returns [ref, isInView].
 * Attach `ref` to any element; `isInView` becomes true once the element
 * enters the viewport (and stays true by default for one-shot animations).
 */
export function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(el); // fire once
      }
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
}

