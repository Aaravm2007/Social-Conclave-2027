import { REGISTER_HREF } from "../features/landing/data/content.js";

// Aceternity "Moving Border": a light runs around the pill.
export default function RegisterButton({ variant = "solid" }) {
  return (
    <a
      className={`register-button register-button-${variant}`}
      href={REGISTER_HREF}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="register-button-face">
        <span>Register now</span>
        <span className="register-button-chip" aria-hidden="true">↗</span>
      </span>
    </a>
  );
}
