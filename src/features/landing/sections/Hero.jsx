import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import RegisterButton from "../../../components/RegisterButton.jsx";
import { Aurora, Spotlight, TextGenerate } from "../../../components/aceternity/index.jsx";
import { Meteors, ThreeDMarquee } from "../../../components/aceternity/motion.jsx";

const agenda = (i) => `/images/agendas/agenda-${i}-800.webp`;
const guest = (i) => `/images/guests/guest-${i}-512.webp`;
const WALL = [
  agenda(0), agenda(1), agenda(2), agenda(3),
  guest(0), guest(1), guest(2), guest(3),
  "/images/events/conclave-960.webp", agenda(4), "/images/events/conclave-org-960.webp", guest(4),
  guest(5), guest(6), guest(7), guest(8),
];

export default function Hero() {
  const heroRef = useRef(null);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 140]);
  const scale = useTransform(scrollY, [0, 700], [1, 0.9]);
  const opacity = useTransform(scrollY, [100, 650], [1, 0.15]);

  useEffect(() => {
    const hero = heroRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      hero.classList.toggle("is-offscreen", !entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // the flowers lean away from the pointer
  const follow = (event) => {
    if (still || event.pointerType !== "mouse") return;
    heroRef.current.style.setProperty("--mx", event.clientX / window.innerWidth - 0.5);
    heroRef.current.style.setProperty("--my", event.clientY / window.innerHeight - 0.5);
  };

  return (
    <section ref={heroRef} onPointerMove={follow} className="hero floral-hero" id="top" aria-labelledby="hero-title">
      <Aurora />
      <ThreeDMarquee images={WALL} />
      <Spotlight />
      <Meteors count={16} />
      <div className="floral-hero-art" aria-hidden="true" />
      <div className="floral-partners" aria-label="Organisers and collaborators">
        <span className="floral-nmims" role="img" aria-label="NMIMS MPSTME">
          <img src="/images/logos/nmims-transparent.png" width="2098" height="308" alt="" />
          <img className="floral-nmims-crest" src="/images/logos/nmims-transparent.png" width="2098" height="308" alt="" />
        </span>
        <span aria-hidden="true" />
        <a href="#top" aria-label="Social Conclave home">
          <img src="/images/hero/floral-conclave.png" width="300" height="99" alt="Social Conclave" />
        </a>
        <span aria-hidden="true" />
        <img src="/images/hero/floral-unai.png" width="360" height="121" alt="United Nations Academic Impact" />
      </div>
      <div className="floral-hero-content">
        <motion.div style={still ? undefined : { y, scale, opacity }}>
          <h1 id="hero-title">
            <TextGenerate delay={0.15}>Social</TextGenerate>
            <TextGenerate delay={0.45}>Conclave <span className="floral-title-year">'27</span></TextGenerate>
          </h1>
        </motion.div>
        <RegisterButton variant="light" />
        <p className="floral-tagline">Bigger conversations.<br />Greater impact.</p>
        <div className="floral-date" aria-label="25 to 28 February 2027">
          <p aria-hidden="true">25 <b>/</b> 26 <b>/</b> 27 <b>/</b> 28</p>
          <span>February 2027</span>
        </div>
      </div>
      <div className="floral-footnote">
        <p>MPSTME, NMIMS<br />Vile Parle West, Mumbai</p>
        <p>Four days. Five agendas.<br />One shared future.</p>
      </div>
    </section>
  );
}
