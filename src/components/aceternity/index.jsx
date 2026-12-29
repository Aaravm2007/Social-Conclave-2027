// Components adapted from https://ui.aceternity.com/components (TSX -> JSX, recoloured).
import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

/** Aurora Background: slow drifting colour ribbons. */
export const Aurora = () => <div className="aurora" aria-hidden="true" />;

/** Spotlight: one soft beam that sweeps in on load. */
export function Spotlight({ className = "", fill = "#b9a7ff" }) {
  return (
    <svg className={`spotlight ${className}`} viewBox="0 0 3787 2842" fill="none" aria-hidden="true">
      <g filter="url(#spotlight-blur)">
        <ellipse cx="1924.71" cy="273.501" rx="1924.71" ry="273.501" transform="matrix(-.822377 -.568943 -.568943 .822377 3631.88 2291.09)" fill={fill} fillOpacity=".2" />
      </g>
      <defs>
        <filter id="spotlight-blur" x="0" y="0" width="3787" height="2842" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="151" />
        </filter>
      </defs>
    </svg>
  );
}

/** Text Generate Effect: text resolves out of a blur. */
export function TextGenerate({ children, delay = 0, className }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, filter: "blur(18px)", y: 30 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 1.3, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  );
}

/** Container Scroll: content tilts upright as it scrolls into view. */
export function ContainerScroll({ children, className = "" }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  return (
    <div ref={ref} className={className} style={{ perspective: 1200 }}>
      <motion.div className="scroll-card" style={still ? undefined : { rotateX, scale }}>{children}</motion.div>
    </div>
  );
}

/** 3D Card: tilts toward the pointer. */
export function TiltCard({ children, className = "", as: Tag = "div" }) {
  const still = useReducedMotion();
  return (
    <Tag
      className={`tilt ${className}`}
      onPointerMove={(event) => {
        if (still || event.pointerType !== "mouse") return;
        const el = event.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--ry", `${((event.clientX - rect.left) / rect.width - 0.5) * 7}deg`);
        el.style.setProperty("--rx", `${(0.5 - (event.clientY - rect.top) / rect.height) * 7}deg`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--rx", "0deg");
        event.currentTarget.style.setProperty("--ry", "0deg");
      }}
    >
      {children}
      <Glow />
    </Tag>
  );
}

/** Glowing Effect: a border highlight that follows the pointer around the card. */
export function Glow() {
  const ref = useRef(null);
  useEffect(() => {
    const glow = ref.current;
    const card = glow.parentElement;
    const move = (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      glow.style.setProperty("--start", `${(Math.atan2(y, x) * 180) / Math.PI + 90}deg`);
    };
    card.addEventListener("pointermove", move);
    return () => card.removeEventListener("pointermove", move);
  }, []);
  return <span ref={ref} className="glow" aria-hidden="true" />;
}

/** Card Spotlight: a soft light under the pointer. */
export function CardSpotlight({ children, className = "", as: Tag = "div", ...props }) {
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const mask = useMotionTemplate`radial-gradient(280px circle at ${x}px ${y}px, black, transparent 80%)`;
  return (
    <Tag
      className={`spot-card ${className}`}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left);
        y.set(event.clientY - rect.top);
      }}
      {...props}
    >
      <motion.span className="spot-light" aria-hidden="true" style={{ maskImage: mask, WebkitMaskImage: mask }} />
      {children}
    </Tag>
  );
}

/** Lamp: two cones of light that open above the children. */
export function Lamp({ children }) {
  const open = { initial: { opacity: 0.2, scaleX: 0.4 }, whileInView: { opacity: 1, scaleX: 1 }, viewport: { once: true }, transition: { duration: 1.4, ease: EASE } };
  return (
    <div className="lamp">
      <motion.span className="lamp-cone lamp-left" aria-hidden="true" {...open} />
      <motion.span className="lamp-cone lamp-right" aria-hidden="true" {...open} />
      <motion.span className="lamp-line" aria-hidden="true" {...open} />
      <Sparkles />
      <div className="lamp-body">{children}</div>
    </div>
  );
}

/** Sparkles: twinkling points, positioned deterministically. */
export function Sparkles({ count = 36 }) {
  return (
    <span className="sparkles" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{ left: `${(i * 61.8) % 100}%`, top: `${(i * 38.2 + (i % 5) * 7) % 100}%`, animationDelay: `${(i % 9) * -0.55}s`, animationDuration: `${3 + (i % 4)}s` }} />
      ))}
    </span>
  );
}

/** Background Beams: light travelling along curved paths. */
export function Beams() {
  return (
    <svg className="beams" viewBox="0 0 696 316" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const o = i * 28;
        return <path key={i} pathLength="1" style={{ animationDelay: `${i * -1.3}s` }} d={`M${-380 + o} ${-189 - i * 8}C${-380 + o} ${-189 - i * 8} ${-312 + o} ${216 - i * 8} ${152 + o} ${343 - i * 8}C${616 + o} ${470 - i * 8} ${684 + o} ${875 - i * 8} ${684 + o} ${875 - i * 8}`} />;
      })}
    </svg>
  );
}

/** Text Hover Effect: outlined wordmark, filled with colour under the pointer. */
export function TextHover({ text }) {
  const [mask, setMask] = useState({ cx: "50%", cy: "50%" });
  const label = (props) => (
    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" textLength="96%" lengthAdjust="spacingAndGlyphs" {...props}>{text}</text>
  );
  return (
    <svg
      className="text-hover"
      viewBox="0 0 1200 180"
      aria-hidden="true"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setMask({ cx: `${((event.clientX - rect.left) / rect.width) * 100}%`, cy: `${((event.clientY - rect.top) / rect.height) * 100}%` });
      }}
    >
      <defs>
        <linearGradient id="hover-ink" x1="0" x2="1">
          <stop offset="0" stopColor="#7dd3c8" />
          <stop offset=".5" stopColor="#b7a0e7" />
          <stop offset="1" stopColor="#f2c879" />
        </linearGradient>
        <radialGradient id="hover-reveal" gradientUnits="userSpaceOnUse" r="260" {...mask}>
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="hover-mask"><rect width="100%" height="100%" fill="url(#hover-reveal)" /></mask>
      </defs>
      {label({ className: "text-hover-outline" })}
      {label({ fill: "url(#hover-ink)", mask: "url(#hover-mask)" })}
    </svg>
  );
}
