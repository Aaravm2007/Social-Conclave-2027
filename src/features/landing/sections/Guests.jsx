import Label from "../../../components/ui/Label.jsx";
import { DIGNITARIES } from "../data/content.js";
import "./guests-marquee.css";

function GuestPortrait({ person: p, index: i }) {
  return (
    <article>
      <img
        src={`/images/guests/guest-${i}-512.webp`}
        srcSet={`/images/guests/guest-${i}-512.webp 512w, /images/guests/guest-${i}-1024.webp 1024w`}
        sizes="(min-width: 701px) 28vw, 62vw"
        width="1024"
        height="1024"
        decoding="async"
        alt={p.name}
        loading="lazy"
      />
      <h3>{p.name}</h3>
      <p>{p.role}</p>
    </article>
  );
}

export default function Guests() {
  // Roughly six seconds per guest, so the loop feels the same length whatever the count.
  const loopSeconds = DIGNITARIES.length * 6;

  return (
    <section id="dignitaries" className="section guests">
      <div className="section-heading">
        <div>
          <Label>A legacy of perspectives</Label>
          <h2>
            They’ve been
            <br />
            <em>part of the conversation.</em>
          </h2>
        </div>
        <p>A few of the voices who have joined past editions.</p>
      </div>

      <div className="guest-carousel">
        <div className="guest-marquee-track" role="region" aria-label="Past guest portraits">
          <div className="guest-marquee" style={{ animationDuration: `${loopSeconds}s` }}>
            <div className="guest-set">
              {DIGNITARIES.map((p, i) => (
                <GuestPortrait key={p.name} person={p} index={i} />
              ))}
            </div>
            {/* Identical copy so the loop joins up seamlessly; hidden from screen readers. */}
            <div className="guest-set" aria-hidden="true">
              {DIGNITARIES.map((p, i) => (
                <GuestPortrait key={`copy-${p.name}`} person={p} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}