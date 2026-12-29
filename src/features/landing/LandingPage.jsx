import { useEffect, useRef } from "react";
import { ShootingStars, TracingBeam, VelocityTicker } from "../../components/aceternity/motion.jsx";
import { AGENDAS } from "./data/content.js";
import Hero from "./sections/Hero.jsx";
import BrandPartners from "./sections/BrandPartners.jsx";
import About from "./sections/About.jsx";
import Agendas from "./sections/Agendas.jsx";
import Experience from "./sections/Experience.jsx";
import Programme from "./sections/Programme.jsx";
import Guests from "./sections/Guests.jsx";
import Collaboration from "./sections/Collaboration.jsx";
import Registration from "./sections/Registration.jsx";
import Faq from "./sections/Faq.jsx";
import ContactSection from "../contact/ContactSection.jsx";

export default function LandingPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      page.style.setProperty("--story-progress", distance > 0 ? Math.min(1, window.scrollY / distance) : 0);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(page);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = page.querySelectorAll([
      ".trust-strip > *", ".section-heading", ".about > div",
      ".agenda-card", ".contact-card", ".contact-signoff", ".experience-heading > div",
      ".experience-grid > article", ".programme-panel",
      ".collaboration > .label", ".collaboration > div", ".join > div", ".faq > div",
      ".day-tabs", ".visit-section", ".guest-carousel", ".floral-partners", ".floral-hero-content", ".floral-footnote",
    ].join(","));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -28px 0px" });
    for (const target of targets) {
      target.classList.add("scroll-reveal");
      observer.observe(target);
    }
    page.classList.add("motion-ready");
    return () => {
      observer.disconnect();
      page.classList.remove("motion-ready");
      for (const target of targets) target.classList.remove("scroll-reveal", "is-revealed");
    };
  }, []);

  return (
    <main id="main" className="landing-page" ref={pageRef}>
      <ShootingStars />
      <TracingBeam />
      <Hero />
      <BrandPartners />
      <div className="ticker-band">
        <VelocityTicker items={AGENDAS.map((a) => a.title)} />
        <VelocityTicker items={AGENDAS.map((a) => a.title)} direction={-1} />
      </div>
      <About />
      <Agendas />
      <Experience />
      <Programme />
      <Guests />
      <Collaboration />
      <Registration />
      <Faq />
      <ContactSection />
    </main>
  );
}
