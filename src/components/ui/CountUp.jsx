
import { useEffect, useRef, useState } from "react";

// Slow start, fast finish (ease-in).
const easeIn = (t) => t * t * t;

// Fast catch-up (ease-out).
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export default function CountUp({
  end = 600,
  suffix = "",
  prefix = "",
  slowDuration = 2800,
  fastDuration = 500,
}) {
  const [display, setDisplay] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return end;
    }
    return 0;
  });

  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const state = {
      started: false,
      done: false,
      phase: "idle",
      t0: 0,
      from: 0,
      fraction: 0,
      duration: slowDuration,
      ease: easeIn,
      frame: 0,
    };

    const tick = (now) => {
      const t = Math.min((now - state.t0) / state.duration, 1);
      const fraction = state.from + (1 - state.from) * state.ease(t);

      state.fraction = fraction;
      setDisplay(Math.round(end * fraction));

      if (t < 1) {
        state.frame = requestAnimationFrame(tick);
      } else {
        state.done = true;
        setDisplay(end);
      }
    };

    const startSlow = () => {
      state.started = true;
      state.phase = "slow";
      state.from = 0;
      state.duration = slowDuration;
      state.ease = easeIn;
      state.t0 = performance.now();
      state.frame = requestAnimationFrame(tick);
    };

    const speedUp = () => {
      cancelAnimationFrame(state.frame);
      state.phase = "fast";
      state.from = state.fraction;
      state.duration = fastDuration;
      state.ease = easeOut;
      state.t0 = performance.now();
      state.frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (state.done) return;

        if (entry.isIntersecting) {
          if (!state.started) startSlow();
        } else if (state.started && state.phase === "slow") {
          speedUp();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(state.frame);
    };
  }, [end, slowDuration, fastDuration]);

  return (
    <data ref={ref} value={display} aria-label={`${prefix}${end.toLocaleString("en-IN")}${suffix}`}>
      {prefix}
      {display.toLocaleString("en-IN")}
      {suffix}
    </data>
  );
}
