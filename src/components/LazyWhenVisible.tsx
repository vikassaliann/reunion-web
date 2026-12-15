"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mounts children the first time they approach the viewport, then keeps them
 * mounted (frontend cache) so revisit / scroll-back does not re-fetch work.
 */
export default function LazyWhenVisible({
  children,
  rootMargin = "280px 0px",
  minHeightClassName = "min-h-[40vh]",
}: {
  children: ReactNode;
  rootMargin?: string;
  minHeightClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShow(true);
          obs.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [show, rootMargin]);

  return (
    <div ref={ref} className={show ? undefined : minHeightClassName}>
      {show ? children : <div className={minHeightClassName} aria-hidden />}
    </div>
  );
}
