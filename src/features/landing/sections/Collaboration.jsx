import Label from "../../../components/ui/Label.jsx";
import { Beams } from "../../../components/aceternity/index.jsx";

export default function Collaboration() {
  return (
    <section className="collaboration section">
      <Beams />
      <Label>Connected across borders</Label>
      <div>
        <h2>
          A wider world.
          <br />
          <em>A shared purpose.</em>
        </h2>
        <p>
          Our collaboration with the Balipara Foundation brings biodiversity
          conservation, ecological restoration, and sustainable livelihoods into
          the conversation — connecting delegates with perspectives beyond
          borders.
        </p>
      </div>
      <div className="collab-signature">
        <span className="collab-logo collab-logo-conclave">
          <img src="/images/logos/conclave-full.png" width="728" height="332" alt="Social Conclave 2027" />
        </span>
        <span className="collab-x" aria-hidden="true">×</span>
        <span className="collab-logo collab-logo-balipara">
          <img
            src="/images/logos/balipara-foundation.jpeg"
            width="580"
            height="200"
            alt="Balipara Foundation"
          />
        </span>
      </div>
    </section>
  );
}