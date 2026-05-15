"use client";

import { useEffect, useState } from "react";

export function useCountUp(
  end: number,
  duration: number = 800,
  shouldStart: boolean = false,
): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldStart || value === end) return;

    const startTime = performance.now();
    const startValue = value;

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setValue(Math.floor(startValue + (end - startValue) * progress));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }, [shouldStart, end, duration]);

  return value;
}
