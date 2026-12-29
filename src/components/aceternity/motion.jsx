// Moving pieces. ThreeDMarquee, Meteors, ShootingStars and TracingBeam are adapted from
// https://ui.aceternity.com/components; all four are CSS-driven here.
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";

/** 3D Marquee: a tilted wall of photos, columns drifting in opposite directions. Decorative. */
export function ThreeDMarquee({ images, columns = 4 }) {
  return (
    <div className="marquee3d" aria-hidden="true">
      <div className="marquee3d-grid">
        {Array.from({ length: columns }, (_, c) => {
          const column = images.filter((_, i) => i % columns === c);
          return (
            <div className="marquee3d-col" key={c} style={{ animationDuration: `${46 + c * 9}s` }}>
              {[...column, ...column].map((src, i) => <img key={i} src={src} alt="" decoding="async" />)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Meteors falling across the parent, which must clip its overflow. */
export function Meteors({ count = 14 }) {
  return (
    <span className="meteors" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{ left: `${(i * 61.8) % 130}%`, animationDelay: `${(i * 1.7) % 9}s`, animationDuration: `${6 + (i % 5)}s` }} />
      ))}
    </span>
  );
}

/** Stars and the odd shooting star behind the whole page. */
export function ShootingStars() {
  return (
    <div className="night-sky" aria-hidden="true">
      {[0, 1, 2].map((i) => <i key={i} style={{ top: `${8 + i * 27}%`, left: `${15 + i * 31}%`, animationDelay: `${i * 4.3}s`, animationDuration: `${11 + i * 3}s` }} />)}
    </div>
  );
}

/** Tracing Beam: a light that runs down the page edge as you scroll. */
export function TracingBeam() {
  const { scrollYProgress } = useScroll();
  const top = useTransform(useSpring(scrollYProgress, { stiffness: 80, damping: 24 }), [0, 1], ["0%", "100%"]);
  return (
    <div className="tracing-beam" aria-hidden="true">
      <motion.span style={{ top }} />
    </div>
  );
}

/** A band of words that drifts, and speeds up or reverses with your scrolling. Decorative. */
export function VelocityTicker({ items, direction = 1 }) {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const offset = useMotionValue(0);
  const sense = useRef(direction);
  useAnimationFrame((_, delta) => {
    if (still) return;
    const v = velocity.get();
    if (Math.abs(v) > 40) sense.current = Math.sign(v) * direction;
    offset.set(offset.get() + sense.current * (delta / 1000) * (2 + Math.min(Math.abs(v) / 150, 12)));
  });
  // wraps within one of the two identical halves
  const x = useTransform(offset, (value) => `${-50 + (((value % 50) + 50) % 50)}%`);
  return (
    <div className="ticker-row" aria-hidden="true">
      <motion.div style={{ x }}>
        {[...items, ...items].map((item, i) => <span key={i}>{item}<b>✳</b></span>)}
      </motion.div>
    </div>
  );
}

/** Words light up one by one as the paragraph scrolls through the screen. */
export function ScrollWords({ text }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.4"] });
  const words = text.split(" ");
  return (
    <p ref={ref}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={still}>{word} </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range, still }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity: still ? 1 : opacity }}>{children}</motion.span>;
}
