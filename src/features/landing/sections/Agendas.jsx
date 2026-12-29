import { useState } from "react";
import { TiltCard } from "../../../components/aceternity/index.jsx";
import Label from "../../../components/ui/Label.jsx";
import AgendaModal from "./AgendaModal.jsx";
import { AGENDAS } from "../data/content.js";

export default function Agendas() {
  const [openIndex, setOpenIndex] = useState(null);
  const activeAgenda = openIndex === null ? null : AGENDAS[openIndex];

  return (
    <section id="agenda" className="section agendas">
      <div className="section-heading">
        <div>
          <Label>Choose your conversation</Label>
          <h2>
            Five agendas.
            <br />
            <em>Infinite possibilities.</em>
          </h2>
        </div>
        <p>
          From the cities we build to the waste we leave behind. Find the
          question you can’t stop thinking about.
        </p>
      </div>
      <div className="agenda-grid">
        {AGENDAS.map((a, i) => (
          <TiltCard as="article" className={`agenda-card agenda-${i}`} key={a.num}>
            <div className="agenda-art">
              <img
                src={`/images/agendas/agenda-${i}-800.webp`}
                srcSet={`/images/agendas/agenda-${i}-800.webp 800w, /images/agendas/agenda-${i}-1600.webp 1600w`}
                sizes="(min-width: 1051px) 28vw, (min-width: 701px) 43vw, 88vw"
                width="1600"
                height="840"
                decoding="async"
                loading="lazy"
                alt={
                  [
                    "Flowing urban architecture",
                    "Industrial smoke and dark flowing ribbons",
                    "Noodles and flowing gold ribbons",
                    "Colourful bird in flight",
                    "Waste collection and flowing silver ribbons",
                  ][i]
                }
              />
              <span>AGENDA / {a.num}</span>
            </div>
            <div className="agenda-content">
              <h3>{a.title}</h3>
              <p>{a.tagline}</p>
              <div className="agenda-card-guide">
                {/* Placeholder: no download yet. Study guides will be added later. */}
                <button type="button" className="agenda-guide">
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  </svg>
                  Download study guide
                </button>
              </div>
              <button
                type="button"
                className="agenda-open"
                onClick={() => setOpenIndex(i)}
                aria-haspopup="dialog"
              >
                Explore the agenda <span aria-hidden="true">+</span>
              </button>
            </div>
          </TiltCard>
        ))}
      </div>
      <AgendaModal
        agenda={activeAgenda}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}