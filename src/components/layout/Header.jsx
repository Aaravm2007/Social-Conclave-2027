import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { NAVIGATION } from "../../features/landing/data/navigation.js";

// Aceternity "Floating Navbar" with a pill that slides to the current section.
export default function Header() {
  const [activeSection, setActiveSection] = useState(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = Math.min(window.innerHeight * 0.25, 180);
      let current = null; // nothing is marked while the hero is on screen
      for (const [id] of NAVIGATION) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= readingLine) current = id;
      }
      setActiveSection(current);
      setCompact(document.getElementById("top").getBoundingClientRect().bottom <= 110);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header className={`site-header${compact ? " is-compact" : ""}`}>
      <motion.nav layoutRoot className="navigation" aria-label="Main navigation">
        {NAVIGATION.map(([id, title]) => (
          <a href={`#${id}`} key={id} aria-current={activeSection === id ? "location" : undefined}>
            {activeSection === id && (
              <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 260, damping: 30 }} />
            )}
            <span>{title}</span>
          </a>
        ))}
      </motion.nav>
    </header>
  );
}
