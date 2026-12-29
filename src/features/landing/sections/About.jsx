import { ContainerScroll, Glow } from "../../../components/aceternity/index.jsx";
import { ScrollWords } from "../../../components/aceternity/motion.jsx";
import Label from "../../../components/ui/Label.jsx";
import CountUp from "../../../components/ui/CountUp.jsx";
import FlipCounter from "../../../components/ui/FlipCounter.jsx";

export default function About() {
  return (
    <section id="about" className="section about">
      <div>
        <Label>More than a conference</Label>
        <h2>
          The future needs
          <br />
          your <em>point of view.</em>
        </h2>
      </div>
      <div className="about-intro">
        <ScrollWords text="Some conversations change the way you see the world. This is where they begin." />
        <p>
          Social Conclave brings young people together to explore the challenges
          shaping our planet — and work towards solutions that reach beyond the
          room.
        </p>
        <a className="text-link dark" href="#agenda">
          Explore what we stand for
        </a>
      </div>
      <ContainerScroll className="about-photo">
        <img
          src="/images/events/conclave-org-960.webp"
          srcSet="/images/events/conclave-org-960.webp 960w, /images/events/conclave-org-1920.webp 1920w"
          sizes="(min-width: 701px) 45vw, 88vw"
          width="1920"
          height="683"
          decoding="async"
          alt="Social Conclave booklet and materials at a previous edition"
          loading="lazy"
        />
        <span>Different perspectives. One shared future.</span>
      </ContainerScroll>
      <div className="about-numbers">
        <div>
          <strong>
            <FlipCounter start={1} end={10} />
            <sup>th</sup>
          </strong>
          <span>Edition. A continuing movement.</span>
          <Glow />
        </div>
        <div>
          <strong>
            <CountUp end={600} suffix="+" />
          </strong>
          <span>Delegates across past editions.</span>
          <Glow />
        </div>
        <div>
          <strong>05</strong>
          <span>Agendas. Real questions to solve.</span>
          <Glow />
        </div>
      </div>
    </section>
  );
}