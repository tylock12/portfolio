import { Contact } from "../Contact/Contact";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <h2>Get in touch</h2>
      <p className="footer__invite">
        Have a project in mind, or just want to say hello? Reach out below.
      </p>
      <Contact />
    </footer>
  );
}
