import Label from "../../../components/ui/Label.jsx";
import { LOCATIONS } from "../data/content.js";
import "./venue-google-map.css";

// Each embed value is only the URL from Google Maps > Share > Embed a map.
// Do not paste the whole <iframe> tag.
const PLACES = [
  {
    // Day 1
    name: "NMIMS · JDSoLA",
    description: "Jyoti Dalal School of Liberal Arts",
    query: "NMIMS Jyoti Dalal School of Liberal Arts, V. L. Mehta Road, Vile Parle West, Mumbai",
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.0980839280733!2d72.8339070754665!3d19.103352551112778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888b9dc73%3A0x38a824511b3e2723!2sNMIMS%20Jyoti%20Dalal%20School%20Of%20Liberal%20Arts%20(JDSoLA)!5e0!3m2!1sen!2sin!4v1798398228363!5m2!1sen!2sin",
  },
  {
    // Day 2: field visit, no map
    name: "Field visit",
    description: "Lunch included",
    query: "Mukesh Patel School of Technology Management and Engineering, Bhakti Vedant Swami Marg, Vile Parle West, Mumbai",
    embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.0980839280733!2d72.8339070754665!3d19.103352551112778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888b9dc73%3A0x38a824511b3e2723!2sNMIMS%20Jyoti%20Dalal%20School%20Of%20Liberal%20Arts%20(JDSoLA)!5e0!3m2!1sen!2sin!4v1798398228363!5m2!1sen!2sin",
  },
  {
    // Days 3 and 4
    name: "MPSTME · New building",
    description: "Mukesh Patel School of Technology Management & Engineering",
    query: "Mukesh Patel School of Technology Management and Engineering, Bhakti Vedant Swami Marg, Vile Parle West, Mumbai",
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.9935554553444!2d72.83485917546663!3d19.107938650968574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888ae67fd%3A0xe0b9538d623ac5d2!2sMukesh%20Patel%20School%20of%20Technology%20Management%20%26%20Engineering%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1798398290578!5m2!1sen!2sin",
  },
];

// Which place each day uses: Day 1, Day 2, Day 3, Day 4
const PLACE_FOR_DAY = [0, 1, 2, 2];

export default function VenueMap({ day = 0 }) {
  const place = PLACES[PLACE_FOR_DAY[day] ?? 0];
  const isFieldVisit = place.query === null;
  const hasMap = !isFieldVisit && Boolean(place.embed);
  const directions = isFieldVisit
    ? ""
    : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.query)}`;

  return (
    <section className="visit-section" aria-labelledby="visit-title">
      <div className="visit-copy">
        <Label>Plan your visit</Label>
        <h3 id="visit-title">
          See you in
          <br />
          <em>Vile Parle.</em>
        </h3>
        <div className="visit-venue">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <div>
            <h4>{place.name}</h4>
            <p>{place.description}</p>
            <span>
              {isFieldVisit ? "Location shared closer to the date" : "Vile Parle West, Mumbai"}
            </span>
          </div>
        </div>

        {!isFieldVisit && (
          <>
            <a
              className="venue-directions"
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get directions in Google Maps (opens in a new tab)"
            >
              <span className="venue-directions-label">Get directions</span>
              <span className="google-maps-lockup" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path fill="#34A853" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Z" />
                  <path fill="#4285F4" d="M7 4a7 7 0 0 0-2 5c0 2 1 4 2 6l5-6Z" />
                  <path fill="#FBBC04" d="m7 15 5-6 5-5a7 7 0 0 0-10 0l5 5Z" />
                  <path fill="#EA4335" d="m7 4 5 5 5-5A7 7 0 0 0 7 4Z" />
                  <circle fill="white" cx="12" cy="9" r="2.5" />
                </svg>
                <span>Maps</span>
              </span>
            </a>
            <p className="visit-link-note">Find your route on Google Maps</p>
          </>
        )}

        <details className="visit-addresses">
          <summary>
            Venues & addresses <span aria-hidden="true">+</span>
          </summary>
          <div>
            {LOCATIONS.map((location) => (
              <article key={location.label}>
                <h4>{location.label}</h4>
                <p>{location.venue}</p>
              </article>
            ))}
          </div>
        </details>
      </div>

      {hasMap ? (
        <div className="visit-map-frame">
          <iframe
            key={place.embed}
            title={`Google Maps showing ${place.name} in Mumbai`}
            src={place.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="visit-map-frame visit-map-empty">
          <p>
            {isFieldVisit
              ? "The field visit meeting point will be shared closer to the date."
              : "The map for this venue is coming soon."}
          </p>
        </div>
      )}
    </section>
  );
}