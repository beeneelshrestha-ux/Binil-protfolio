import { SplitLines } from "../SplitText";
import { skillBars, skillTags } from "../../data/content";

export default function Skills() {
  const tags = [...skillTags, ...skillTags];

  return (
    <section id="skills" className="panel skills-panel" data-scene="skills">
      <div className="panel-head">
        <span className="section-tag">Capabilities</span>
        <SplitLines as="h2" className="section-title">
          Skills that
          <br />
          move campaigns.
        </SplitLines>
      </div>

      <div className="skills-marquee">
        <div className="skills-track">
          {tags.map((tag, index) => (
            <span key={`${tag}-${index}`}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="skill-bars">
        {skillBars.map((skill) => (
          <article key={skill.name} className="skill-bar reveal-card" data-tilt>
            <div className="skill-bar-top">
              <span>{skill.name}</span>
              <em>{skill.width}%</em>
            </div>
            <div className="skill-bar-track">
              <span data-width={skill.width} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
