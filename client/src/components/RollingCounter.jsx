import { useCallback, useEffect, useRef, useState } from 'react';

export default function RollingCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1600,
  delay = 0,
  replayTrigger = 0,
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const [settled, setSettled] = useState(false);
  const ref = useRef(null);
  const frameRef = useRef(null);
  const timerRef = useRef(null);
  const wasVisibleRef = useRef(false);

  const stopAnimation = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const runAnimation = useCallback((customDuration = duration, customDelay = delay) => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    stopAnimation();
    if (reduced) {
      setDisplayValue(target);
      setSettled(true);
      return;
    }

    setSettled(false);
    setDisplayValue(0);

    timerRef.current = window.setTimeout(() => {
      const startTime = performance.now();
      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / customDuration, 1);
        const eased = 1 - (1 - progress) ** 4;
        setDisplayValue(target * eased);
        if (progress < 1) {
          frameRef.current = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
          setSettled(true);
          frameRef.current = null;
        }
      };
      frameRef.current = window.requestAnimationFrame(step);
    }, customDelay);
  }, [delay, duration, stopAnimation, target]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 160 && rect.bottom > 0) {
      wasVisibleRef.current = true;
      runAnimation(duration, delay);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !wasVisibleRef.current) {
            wasVisibleRef.current = true;
            runAnimation(duration, delay);
          } else if (!entry.isIntersecting) {
            wasVisibleRef.current = false;
          }
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      stopAnimation();
    };
  }, [delay, duration, runAnimation, stopAnimation]);

  useEffect(() => {
    if (replayTrigger > 0) {
      runAnimation(850, 0);
    }
  }, [replayTrigger, runAnimation]);

  const formatted = decimals > 0
    ? displayValue.toFixed(decimals)
    : Math.round(displayValue).toString();

  return (
    <strong ref={ref} className={`rolling-number ${settled ? 'is-settled' : ''}`}>
      {prefix}{formatted}{suffix}
    </strong>
  );
}
