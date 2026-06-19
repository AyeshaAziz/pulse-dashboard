import { useState, useEffect, useRef } from 'react';

export function useAnimatedCounter(end, duration = 1500, start = 0) {
  const [count, setCount] = useState(start);
  const startRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    if (end === start) return;

    const step = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(start + (end - start) * easeOut));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      }
    };

    startRef.current = null;
    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [end, duration, start]);

  return count;
}
