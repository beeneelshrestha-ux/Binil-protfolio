import { SplitLines } from "../SplitText";
import { experience } from "../../data/content";

export default function Experience() {
  return (
    <section id="experience" className="panel experience-panel" data-scene="experience">
      <div className="panel-head">
        <span className="section-tag">Experience</span>
        <SplitLines as="h2" className="section-title">
          Where I&apos;ve
          <br />
          created impact.
        </SplitLines>
      </div>

      <div className="timeline">
        <span className="timeline-line" />
        <article className="timeline-item reveal-card" data-tilt>
          <div className="timeline-dot" />
          <div className="timeline-content">
            <div className="timeline-meta">
              <time dateTime={experience.datetime}>{experience.period}</time>
              <span className="pill">Latest</span>
            </div>
            <h3>{experience.title}</h3>
            <p className="role-org">{experience.company}</p>
            <ul>
              {experience.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
