import { useEffect, useRef, useState } from "react";
import { NAVIGATION } from "../../features/landing/data/navigation.js";
import NavigationRibbon from "./NavigationRibbon.jsx";
import "./header.css";

// Each navigation destination has a complete palette, independent of pale page backgrounds.
const sectionPalettes = {
  hero: ["#192f61", "#356eb2", "#82acd8", "#f2f0df", "#baa2dd", "#7c67ad"],
  about: ["#204d4a", "#3c8275", "#9ac5b4", "#f0e6ca", "#c3a667", "#697b58"],
  agenda: ["#783c43", "#c66b56", "#e9a76f", "#f5dfae", "#99ad71", "#526d64"],
  why: ["#234d4c", "#438e83", "#9abf64", "#e6ecb0", "#d6b85c", "#80b3ac"],
  faq: ["#463762", "#8061a8", "#b39bcf", "#eee2f1", "#cf94b1", "#946980"],
  contact: ["#633f64", "#a25d80", "#d18ba3", "#f3d9d5", "#baa1d4", "#8272ad"],
};

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(null);
  const [compact, setCompact] = useState(false);
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const intent = useRef(null);

  useEffect(() => {
    let frame;
    const update = () => {
      frame = null;
      const line = 150;
      let current = null;
      for (const [id] of NAVIGATION) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= line) current = id;
      }
      if (intent.current) {
        const target = document.getElementById(intent.current.id);
        if (Date.now() > intent.current.until || Math.abs(target.getBoundingClientRect().top - 90) < 12) intent.current = null;
      }
      setActive(intent.current?.id || current);
      setCompact(window.scrollY > 80);

    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const interrupt = () => { intent.current = null; schedule(); };
    const key = (event) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) interrupt();
      if (event.key === "Escape" && headerRef.current.classList.contains("menu-open")) { setMenu(false); toggleRef.current?.focus(); }
    };
    const outside = (event) => { if (!headerRef.current.contains(event.target)) setMenu(false); };
    const breakpoint = matchMedia("(min-width: 821px)");
    const resize = () => { if (breakpoint.matches) setMenu(false); schedule(); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    window.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  const palette = sectionPalettes[active] || sectionPalettes.hero;
  const theme = Object.fromEntries(palette.map((colour, index) => [`--ribbon-band-${index}`, colour]));
  theme["--ribbon-accent"] = palette[1];

  return (
    <header style={theme} ref={headerRef} className={`ribbon-header${compact ? " is-condensed" : ""}${menu ? " menu-open" : ""}`}>
      <a className="ribbon-brand" href="#top" aria-label="Social Conclave home" onClick={() => setMenu(false)}>
        <img src="/images/logos/conclave-favicon.png" alt="" width="36" height="36" />
        <span>Social Conclave <small>’27</small></span>
      </a>
      <button ref={toggleRef} className="ribbon-toggle" aria-expanded={menu} aria-controls="conclave-navigation" onClick={() => setMenu(!menu)}>
        {menu ? "Close" : "Menu"}<span aria-hidden="true">+</span>
      </button>
      <nav id="conclave-navigation" ref={navRef} className="ribbon-nav" aria-label="Main navigation">
        <div className="ribbon-links">
          {NAVIGATION.map(([id, title]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              intent.current = { id, until: Date.now() + 1800 };
              setActive(id);
              setMenu(false);
              if (matchMedia("(max-width: 820px)").matches) toggleRef.current?.focus({ preventScroll: true });
            }}>{title}</a>
          ))}
        </div>
        <NavigationRibbon active={active} navigationRef={navRef} />
      </nav>
    </header>
  );
}
