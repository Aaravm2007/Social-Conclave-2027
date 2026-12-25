
import { useEffect, useRef, useState } from "react";
import "./flip-counter.css";

export default function FlipCounter({ start = 1, end = 10, interval = 320 }) {
  const [value, setValue] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return end;
    }
    return start;
  });

  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let timer = 0;
    let current = start;
    let started = false;

    const step = () => {
      current += 1;
      setValue(current);

      if (current < end) {
        timer = window.setTimeout(step, interval);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          timer = window.setTimeout(step, interval);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [start, end, interval]);

  return (
    <data
      ref={ref}
      className="flip-counter"
      value={value}
      aria-label={String(end)}
    >
      {String(value).split("").map((digit, i) => (
        <b
          key={`${value}-${i}`}
          className="flip-digit"
          aria-hidden="true"
        >
          {digit}
        </b>
      ))}
    </data>
  );
}
