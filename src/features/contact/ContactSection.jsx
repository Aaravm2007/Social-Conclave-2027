import { useState } from "react";
import Label from "../../components/ui/Label.jsx";
import SocialIcon from "../../components/ui/SocialIcon.jsx";
import { CONTACT_EMAIL, EVENT, LOCATIONS } from "../landing/data/content.js";
import "./contact-section.css";

export default function ContactSection() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus("Email copied. Ready when you are.");
    } catch {
      setCopyStatus("Copy unavailable. Select the email address or use the email link.");
    }
  }

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="contact-intro section-heading">
        <svg className="contact-bloom" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" aria-hidden="true">
          <path d="M50 12v76M12 50h76M23 23l54 54M23 77l54-54" />
        </svg>
        <div>
          <Label>Contact us</Label>
          <h2 id="contact-title">Big ideas start<br />with <em>a hello.</em></h2>
        </div>
        <p>Questions about the conclave, a collaboration in mind, or simply curious? Let’s start a conversation.</p>
      </div>

      <div className="contact-channels">
        <article className="contact-card contact-email">
          <div className="contact-card-top"><Label>01 / Write to us</Label><span aria-hidden="true">↗</span></div>
          <h3>Let’s talk.</h3>
          <p>For delegate enquiries, partnerships, and everything Social Conclave.</p>
          <a className="contact-email-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <div className="contact-email-actions">
            <a className="button" href={`mailto:${CONTACT_EMAIL}`}>Send an email <span aria-hidden="true">↗</span></a>
            <button className="contact-copy" onClick={copyEmail}>Copy email <span aria-hidden="true">⧉</span></button>
          </div>
          <p className="contact-status" role="status">{copyStatus}</p>
        </article>

        <a className="contact-card contact-instagram" href="https://www.instagram.com/social_conclave/" target="_blank" rel="noopener noreferrer">
          <div className="contact-card-top"><Label>02 / Behind the scenes</Label><span aria-hidden="true">↗</span></div>
          <SocialIcon platform="instagram" />
          <h3>Follow the<br /><em>conversation.</em></h3>
          <p>Meet the committee. Catch the moments. Stay close to what’s next.</p>
          <span className="contact-handle">@social_conclave</span>
          <span className="contact-card-cta">Find us on Instagram <span aria-hidden="true">↗</span><span className="contact-sr-only"> (opens in a new tab)</span></span>
        </a>

        <article className="contact-card contact-visit">
          <div className="contact-card-top"><Label>03 / Find us</Label><span aria-hidden="true">⌖</span></div>
          <h3>Rooted in Mumbai.<br /><em>Open to the world.</em></h3>
          <address>{LOCATIONS[1].venue}</address>
          <a className="contact-card-cta" href="https://www.google.com/maps/search/?api=1&query=Mukesh+Patel+School+of+Technology+Management+and+Engineering+Vile+Parle+West+Mumbai" target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span><span className="contact-sr-only"> (opens in a new tab)</span></a>
        </article>

        <a className="contact-card contact-linkedin" href="https://www.linkedin.com/company/socialconclave/" target="_blank" rel="noopener noreferrer">
          <div className="contact-card-top"><Label>04 / Stay connected</Label><SocialIcon platform="linkedin" /></div>
          <h3>Connections with<br /><em>common purpose.</em></h3>
          <p>Follow Social Conclave on LinkedIn for updates and conversations that move us forward.</p>
          <span className="contact-card-cta">Connect on LinkedIn <span aria-hidden="true">↗</span><span className="contact-sr-only"> (opens in a new tab)</span></span>
        </a>
      </div>

      <div className="contact-signoff">
        <Label>See you at the conclave</Label>
        <p>{EVENT.dates} <span aria-hidden="true">·</span> Mumbai, India</p>
        <p className="contact-organiser">Organised by {EVENT.organiser}</p>
        <a href="#schedule" className="contact-card-cta">Explore the four-day programme <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
