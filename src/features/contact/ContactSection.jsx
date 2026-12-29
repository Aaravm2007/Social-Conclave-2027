import { useState } from "react";
import { Meteors } from "../../components/aceternity/motion.jsx";
import Label from "../../components/ui/Label.jsx";
import SocialIcon from "../../components/ui/SocialIcon.jsx";
import { CONTACT_EMAIL, EVENT, LOCATIONS } from "../landing/data/content.js";
import { Glow } from "../../components/aceternity/index.jsx";

const DIRECTIONS_HREF =
  "https://www.google.com/maps/search/?api=1&query=Mukesh+Patel+School+of+Technology+Management+and+Engineering+Vile+Parle+West+Mumbai";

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
    <section id="contact" className="section contact-letter" aria-labelledby="contact-title">
      <header className="contact-letter-head">
        <Label>Contact us</Label>
        <h2 id="contact-title">
          Big ideas start
          <br />
          with <em>a hello.</em>
        </h2>
        <p>
          Questions about the conclave, a collaboration in mind, or simply curious?
          Let’s start a conversation.
        </p>
      </header>

      <article className="contact-postcard">
        <Meteors count={12} />
        <div className="contact-postcard-main">
          <Label>01 / Write to us</Label>
          <h3>Let’s talk.</h3>
          <p>For delegate enquiries, partnerships, and everything Social Conclave.</p>
          <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <div className="contact-actions">
            <a className="button" href={`mailto:${CONTACT_EMAIL}`}>
              Send an email <span aria-hidden="true">↗</span>
            </a>
            <button type="button" className="contact-copy" onClick={copyEmail}>
              Copy email
            </button>
          </div>
          <p className="contact-status" role="status">{copyStatus}</p>
        </div>

        <div className="contact-postmark" aria-hidden="true">
          <svg viewBox="0 0 140 140">
            <defs>
              <path id="postmark-ring" d="M70 70 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0" />
            </defs>
            <circle className="postmark-disc" cx="70" cy="70" r="66" />
            <text className="postmark-text">
              <textPath href="#postmark-ring" textLength="300" lengthAdjust="spacing">
                MUMBAI · SOCIAL CONCLAVE · 2027 ·
              </textPath>
            </text>
            <path className="postmark-envelope" d="M48 62h44v28H48z M48 62l22 16 22-16" />
          </svg>
        </div>
        <Glow />
      </article>

      <ul className="contact-stamps">
        <li>
          <a
            className="contact-stamp"
            href="https://www.instagram.com/social_conclave/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Glow />
            <span className="contact-stamp-num">02</span>
            <SocialIcon platform="instagram" />
            <h3>Follow the conversation.</h3>
            <p>Meet the committee. Catch the moments. Stay close to what’s next.</p>
            <span className="contact-stamp-meta">@social_conclave</span>
            <span className="contact-stamp-go">
              Find us on Instagram <span aria-hidden="true">↗</span>
              <span className="contact-sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </li>

        <li>
          <article className="contact-stamp">
            <Glow />
            <span className="contact-stamp-num">03</span>
            <span className="contact-stamp-pin" aria-hidden="true">⌖</span>
            <h3>Rooted in Mumbai.</h3>
            <address>{LOCATIONS[1].venue}</address>
            <a className="contact-stamp-go" href={DIRECTIONS_HREF} target="_blank" rel="noopener noreferrer">
              Get directions <span aria-hidden="true">↗</span>
              <span className="contact-sr-only"> (opens in a new tab)</span>
            </a>
          </article>
        </li>

        <li>
          <a
            className="contact-stamp"
            href="https://www.linkedin.com/company/socialconclave/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Glow />
            <span className="contact-stamp-num">04</span>
            <SocialIcon platform="linkedin" />
            <h3>Connections with common purpose.</h3>
            <p>Follow Social Conclave on LinkedIn for updates and conversations that move us forward.</p>
            <span className="contact-stamp-go">
              Connect on LinkedIn <span aria-hidden="true">↗</span>
              <span className="contact-sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </li>
      </ul>

      <div className="contact-signoff">
        <Label>See you at the conclave</Label>
        <p className="contact-signoff-line">
          {EVENT.dates} <span aria-hidden="true">·</span> Mumbai, India
        </p>
        <p className="contact-organiser">Organised by {EVENT.organiser}</p>
        <a href="#schedule" className="contact-stamp-go">
          Explore the four-day programme <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}