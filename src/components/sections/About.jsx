import { SplitLines } from "../SplitText";
import { highlights } from "../../data/content";

export default function About() {
  return (
    <section id="about" className="panel about-panel" data-scene="about">
      <div className="panel-head">
        <span className="section-tag">About</span>
        <SplitLines as="h2" className="section-title">
          Creative mind.
          <br />
          Calm under pressure.
        </SplitLines>
      </div>
      <div className="about-layout">
        <article className="about-card reveal-card">
          <p>
            Motivated and aspiring IT professional with a strong interest in photo and video editing,
            digital content creation, and creative technology. Skilled in communication, leadership,
            and event coordination — handling responsibilities calmly and professionally under pressure.
          </p>
        </article>
        <article className="about-card reveal-card">
          <p>
            Experienced in managing tasks efficiently, supporting team activities, and contributing
            to marketing and promotional initiatives. Passionate about combining creativity with
            technology while continuously developing skills for growth in IT and marketing.
          </p>
        </article>
        <aside className="about-highlight reveal-card">
          <h3>Quick Highlights</h3>
          <ul>
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
