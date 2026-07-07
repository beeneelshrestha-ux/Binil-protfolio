import { SplitLines } from "../SplitText";
import { education } from "../../data/content";

export default function Education() {
  return (
    <section id="education" className="panel education-panel" data-scene="education">
      <div className="panel-head">
        <span className="section-tag">Education</span>
        <SplitLines as="h2" className="section-title">
          Learning path &
          <br />
          certifications.
        </SplitLines>
      </div>

      <div className="bento-grid">
        {education.map((item) => (
          <article
            key={item.title}
            className={[
              "bento",
              "reveal-card",
              item.large ? "large" : "",
              item.wide ? "wide" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            data-tilt
          >
            <span className="bento-label">{item.type}</span>
            <h3>{item.title}</h3>
            {item.place && <p>{item.place}</p>}
            {item.note && <strong>{item.note}</strong>}
            {item.certs && (
              <div className="cert-tags">
                {item.certs.map((cert) => (
                  <span key={cert}>{cert}</span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
