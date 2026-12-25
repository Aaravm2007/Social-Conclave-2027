import Label from "../../../components/ui/Label.jsx";
import "./collaboration-signature.css";

export default function Collaboration() {
  return (
    <section className="collaboration section">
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
      <span className="collab-signature">
        SOCIAL CONCLAVE <span>×</span> BALIPARA FOUNDATION
      </span>
    </section>
  );
}