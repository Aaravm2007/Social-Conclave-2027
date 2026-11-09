import { useEffect, useRef, useState } from "react";

const colours = Array.from({ length: 6 }, (_, index) => `var(--ribbon-band-${index})`);

export default function NavigationRibbon({ active, navigationRef }) {
  const [target, setTarget] = useState({ width: 500, centre: 250, spread: .35 });
  const [shape, setShape] = useState(target);
  const current = useRef(target);
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    const nav = navigationRef.current;
    const measure = () => {
      const bounds = nav.getBoundingClientRect();
      if (!bounds.width) return;
      const link = nav.querySelector('[aria-current="location"]');
      const rect = link?.getBoundingClientRect();
      setTarget({ width: bounds.width, centre: rect ? rect.left - bounds.left + rect.width / 2 : bounds.width / 2, spread: rect ? 1 : .35 });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach(link => observer.observe(link));
    let alive = true;
    document.fonts.ready.then(() => { if (alive) measure(); });
    measure();
    return () => { alive = false; observer.disconnect(); };
  }, [active, navigationRef]);

  useEffect(() => {
    if (reduced) {
      const frame = requestAnimationFrame(() => { current.current = target; setShape(target); });
      return () => cancelAnimationFrame(frame);
    }
    const from = current.current;
    const start = performance.now();
    let frame;
    const animate = (now) => {
      const t = Math.min(1, (now - start) / 420);
      const eased = 1 - (1 - t) ** 3;
      const next = Object.fromEntries(Object.keys(target).map(key => [key, from[key] + (target[key] - from[key]) * eased]));
      next.bend = (target.centre - from.centre) * Math.sin(t * Math.PI) * .025;
      current.current = next;
      setShape(next);
      if (t < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target, reduced]);

  const path = (band) => {
    const points = (edge, reverse) => Array.from({ length: 65 }, (_, i) => {
      const x = (reverse ? 64 - i : i) / 64 * shape.width;
      const centre = shape.centre + (shape.bend || 0) * (band - 2.5);
      const fan = Math.exp(-(((x - centre) / 55) ** 2)) * shape.spread;
      const thickness = 9 + 16 * fan;
      const y = 22 - 3 * fan + (edge / 6 - .5) * thickness;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });
    return `M${points(band, false).join(" L")} L${points(band + 1, true).join(" L")}Z`;
  };
  return <svg className="navigation-ribbon" viewBox={`0 0 ${shape.width} 38`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
    {colours.map((colour, i) => <path key={colour} d={path(i)} style={{ fill: colour }} stroke={i % 2 ? "#192f6140" : "#ffffff60"} strokeWidth=".25" />)}
  </svg>;
}
