import { useState, useEffect, useRef } from 'react';

export default function AnimatedCounter({ value, duration = 1500, prefix = '', suffix = '', decimals = 0, className = '' }) {
  const [display, setDisplay] = useState(0);
  const prevValue = useRef(0);
  const frameRef = useRef(null);

  useEffect(() => {
    const start = prevValue.current;
    const end = typeof value === 'number' ? value : parseFloat(value) || 0;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;

      setDisplay(current);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        prevValue.current = end;
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, [value, duration]);

  const formatted = Math.abs(display) >= 1000000
    ? `${(display / 1000000).toFixed(2)}M`
    : Math.abs(display) >= 1000
      ? `${(display / 1000).toFixed(1)}K`
      : display.toFixed(decimals);

  return (
    <span className={className}>
      {prefix}{display < 0 ? '-' : ''}{formatted}{suffix}
    </span>
  );
}
