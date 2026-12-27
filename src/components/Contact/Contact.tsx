import { profile } from "../../data/profile";
import "./Contact.css";

export function Contact() {
  return (
    <div className="contact">
      <ul className="contact__list">
        <li>
          <a href={`mailto:${profile.email}`}>✉ {profile.email}</a>
        </li>
        <li>
          <a href={profile.locationUrl} target="_blank" rel="noreferrer">
            📍 {profile.locationText}
          </a>
        </li>
        <li>
          <a href={profile.resume} download>
            📄 Download my resume (PDF)
          </a>
        </li>
      </ul>
      <ul className="contact__social-list">
        <li>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            GH
          </a>
        </li>
        <li>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            in
          </a>
        </li>
      </ul>
    </div>
  );
}
