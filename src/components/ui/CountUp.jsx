import { useEffect, useRef, useState } from "react";

// Slow start, fast finish (ease-in) while the element is on screen.
const easeIn = (t) => t * t * t;
// Fast catch-up (ease-out) if the user scrolls past before it finishes.
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export default function CountUp({
  end = 600,
  suffix = "",
  slowDuration = 2800,
  fastDuration = 500,
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect users who prefer reduced motion.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(end);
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
      // Jump to the fast phase from wherever the count currently is.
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
          // User scrolled past before it finished: catch up fast.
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
    <data ref={ref} value={display} aria-label={`${end}${suffix}`}>
      {display}
      {suffix}
    </data>
  );
}