import CountUp from "../../../components/ui/CountUp.jsx";
import FloralAccent from "./FloralAccent.jsx";
import { Meteors } from "../../../components/aceternity/motion.jsx";
import Label from "../../../components/ui/Label.jsx";
import RegisterButton from "../../../components/RegisterButton.jsx";
import { FEES } from "../data/content.js";
import { Sparkles } from "../../../components/aceternity/index.jsx";

export default function Registration() {
  return (
    <section id="register" className="section join floral-chapter">
      <div className="join-intro">
        <Label>Your perspective belongs here</Label>
        <h2>
          Don’t just watch
          <br />
          the world change.
          <br />
          <em>Be part of it.</em>
        </h2>
        <p>
          Four days. Five agendas. A room full of people
          <br />
          who believe we can do better, together.
        </p>
        <FloralAccent variant="invitation" />
      </div>

      <article className="join-seal-card">
        <Sparkles count={20} />
        <Meteors count={10} />
        <div className="join-seal">
          <svg className="join-seal-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path
                id="join-seal-path"
                d="M 100 100 m -74 0 a 74 74 0 1 1 148 0 a 74 74 0 1 1 -148 0"
              />
            </defs>
            <text>
              <textPath href="#join-seal-path" textLength="458" lengthAdjust="spacing">
                EARLY BIRD · ALL FOUR DAYS · EARLY BIRD · ALL FOUR DAYS ·
              </textPath>
            </text>
          </svg>
          <div className="join-seal-center">
            <span className="join-seal-amount"><CountUp prefix="₹" end={1600} slowDuration={1200} /></span>
            <span className="join-seal-unit">per delegate</span>
          </div>
        </div>

        <ol className="join-seal-list">
          {FEES.inclusions.map((x, i) => (
            <li key={x}>
              <span className="join-seal-index">{String(i + 1).padStart(2, "0")}</span>
              <span>{x}</span>
            </li>
          ))}
        </ol>

        <div className="join-seal-foot">
          <span>{FEES.gst}</span>
          <RegisterButton />
        </div>
      </article>
    </section>
  );
}