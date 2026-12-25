import { useState } from "react";
import { LOCATIONS } from "../landing/data/content.js";

const DIRECTIONS_HREF =
  "https://www.google.com/maps/search/?api=1&query=Mukesh+Patel+School+of+Technology+Management+and+Engineering+Vile+Parle+West+Mumbai";

export default function VisitStamp() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`visit-stamp${flipped ? " is-flipped" : ""}`}>
      <div className="visit-stamp-inner">
        {/* Front face */}
        <div className="visit-stamp-face visit-stamp-front" inert={flipped ? "" : undefined}>
          <span className="contact-stamp-num">03</span>
          <span className="contact-stamp-pin" aria-hidden="true">⌖</span>
          <h3>Rooted in Mumbai.</h3>
          <button
            type="button"
            className="visit-stamp-button"
            aria-expanded={flipped}
            aria-controls="visit-stamp-back"
            onClick={() => setFlipped(true)}
          >
            Show the venue <span aria-hidden="true">→</span>
          </button>
        </div>

        {/* Back face */}
        <div
          id="visit-stamp-back"
          className="visit-stamp-face visit-stamp-back"
          inert={flipped ? undefined : ""}
        >
          <span className="contact-stamp-num">03 / Venue</span>
          <address>{LOCATIONS[1].venue}</address>
          <div className="visit-stamp-actions">
            <a
              className="visit-stamp-button"
              href={DIRECTIONS_HREF}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions <span aria-hidden="true">↗</span>
              <span className="contact-sr-only"> (opens in a new tab)</span>
            </a>
            <button
              type="button"
              className="visit-stamp-button"
              onClick={() => setFlipped(false)}
            >
              <span aria-hidden="true">←</span> Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}