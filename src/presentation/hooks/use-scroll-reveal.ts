"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollReveal(
  options: IntersectionObserverInit = { rootMargin: "-80px" },
) {
  const ref = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || isRevealed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0, ...options },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isRevealed, options.rootMargin]);

  return { ref, isRevealed };
}
