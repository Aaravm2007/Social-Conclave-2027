import { REGISTER_HREF } from "../features/landing/data/content.js";
import "./register-button.css";

export default function RegisterButton({ variant = "solid" }) {
  return (
    <a
      className={`register-button register-button-${variant}`}
      href={REGISTER_HREF}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="register-button-label">Register now</span>
      <span className="register-button-chip" aria-hidden="true">↗</span>
    </a>
  );
}