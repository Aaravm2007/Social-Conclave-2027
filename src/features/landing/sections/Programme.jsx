import { motion } from "motion/react";
import VenueMap from "./VenueMap.jsx";
import { useState } from "react";
import Label from "../../../components/ui/Label.jsx";
import { SCHEDULE } from "../data/content.js";

export default function Programme() {
  const [day, setDay] = useState(0);
  const current = SCHEDULE[day];

  return (
    <section id="schedule" className="section programme">
      <div className="section-heading">
        <div>
          <Label>Make four days count</Label>
          <h2>
            Step into
            <br />
            <em>the experience.</em>
          </h2>
        </div>
        <p>
          25–28 February 2027
          <br />
          Vile Parle West, Mumbai
        </p>
      </div>
      <div className="day-tabs" role="tablist" aria-label="Event days">
        {SCHEDULE.map((d, i) => (
          <button
            key={d.day}
            role="tab"
            id={`day-tab-${i}`}
            aria-selected={day === i}
            aria-controls="day-panel"
            tabIndex={day === i ? 0 : -1}
            onKeyDown={(event) => {
              const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
              if (!keys.includes(event.key)) return;
              event.preventDefault();
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? 3
                    : (i + (event.key === "ArrowRight" ? 1 : 3)) % 4;
              setDay(next);
              event.currentTarget.parentElement.children[next].focus();
            }}
            onClick={() => setDay(i)}
          >
            {day === i && <motion.i layoutId="day-pill" className="day-pill" aria-hidden="true" />}
            <span>{d.day}</span>
            <strong>{25 + i} FEB</strong>
          </button>
        ))}
      </div>
      <div
        key={day}
        className="programme-panel"
        id="day-panel"
        role="tabpanel"
        aria-labelledby={`day-tab-${day}`}
      >
        <div className="day-intro">
          <h3>
            {
              [
                "The conversation starts.",
                "Out of the room. Into the world.",
                "Challenge your perspective.",
                "Turn ideas into possibilities.",
              ][day]
            }
          </h3>
          <p>{current.venue}</p>
        </div>

        <table className="schedule-table">
          <caption>
            Schedule for {current.day}, {current.date}
          </caption>
          <thead>
            <tr>
              <th scope="col" className="col-no">No.</th>
              <th scope="col" className="col-time">Time</th>
              <th scope="col" className="col-session">Session</th>
            </tr>
          </thead>
          <tbody>
            {current.items.map((x, i) => (
              <tr key={x.time + x.title} style={{ "--row": i }}>
                <td className="col-no">{String(i + 1).padStart(2, "0")}</td>
                <th scope="row" className="col-time">
                  {x.time}
                </th>
                <td className="col-session">{x.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <VenueMap day={day} />
    </section>
  );
}