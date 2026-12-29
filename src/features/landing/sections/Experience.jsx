import CountUp from "../../../components/ui/CountUp.jsx";
import { useState } from "react";
import FloralAccent from "./FloralAccent.jsx";
import Label from "../../../components/ui/Label.jsx";
import { CardSpotlight, Lamp } from "../../../components/aceternity/index.jsx";

const POINTS = [
  {
    title: "Beyond the classroom.",
    intro: "Get closer to the issues you’re here to solve.",
    activities: [
      "Field visits",
      "A mock panchayat",
      "Conversations with NGOs and experts",
    ],
  },
  {
    title: "Find your people.",
    intro: "New perspectives by day. Connections that outlast the conclave.",
    activities: ["Comedy night", "A social mixer after hours"],
  },
  {
    title: "Take the experience forward.",
    intro: "Carry your contribution home with you.",
    activities: [
      "An exclusive delegate kit",
      "A UN Certificate of Participation",
    ],
  },
];

export default function Experience() {
  // null means every point starts closed.
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="experience section floral-chapter" id="why">
      <div className="experience-heading">
        <div>
          <Label>Leave with more than memories</Label>
          <h2>
            Come for the ideas.
            <br />
            <em>Stay for everything else.</em>
          </h2>
        </div>
        <FloralAccent variant="experience" />
      </div>

      <Lamp>
      <div className="experience-prize">
        <p className="experience-prize-label">The prize pool</p>
        <strong><CountUp prefix="₹" end={250000} slowDuration={1200} /></strong>
      </div>
      </Lamp>

      <ul className="experience-points">
        {POINTS.map((item, i) => {
          const isOpen = openIndex === i;
          const panelId = `experience-point-${i}`;
          return (
            <CardSpotlight as="li" key={item.title} className={isOpen ? "is-open" : ""}>
              <button
                type="button"
                className="experience-point-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <span>{item.title}</span>
                <span className="experience-point-icon" aria-hidden="true">
                  +
                </span>
              </button>
              <div id={panelId} className="experience-point-panel">
                <div>
                  <p className="experience-point-intro">{item.intro}</p>
                  <ul className="experience-point-activities">
                    {item.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardSpotlight>
          );
        })}
      </ul>
    </section>
  );
}