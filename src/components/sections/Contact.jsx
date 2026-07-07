import MagneticButton from "../MagneticButton";
import { SplitLines } from "../SplitText";
import { contact } from "../../data/content";

export default function Contact() {
  return (
    <section id="contact" className="panel contact-panel" data-scene="contact">
      <div className="contact-shell reveal-card">
        <div className="panel-head compact">
          <span className="section-tag">Contact</span>
          <SplitLines as="h2" className="section-title">
            Let&apos;s build something
            <br />
            remarkable together.
          </SplitLines>
        </div>
        <SplitLines className="contact-copy">
          Open to opportunities in marketing, content creation, and creative technology. Reach out —
          I&apos;d love to connect.
        </SplitLines>
        <div className="contact-grid">
          <a className="contact-tile magnetic-wrap" href={`mailto:${contact.email}`} data-magnetic>
            <span>Email</span>
            <strong>{contact.email}</strong>
          </a>
          <a className="contact-tile magnetic-wrap" href="tel:+9779762415882" data-magnetic>
            <span>Phone</span>
            <strong>{contact.phone}</strong>
          </a>
          <div className="contact-tile static">
            <span>Location</span>
            <strong>{contact.location}</strong>
          </div>
        </div>
        <MagneticButton href={`mailto:${contact.email}`} className="large">
          Start a Conversation
        </MagneticButton>
      </div>
    </section>
  );
}
