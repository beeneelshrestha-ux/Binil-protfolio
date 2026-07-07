import MagneticButton from "../MagneticButton";
import SplitChars, { SplitLines } from "../SplitText";
import { stats } from "../../data/content";

export default function Hero() {
  return (
    <section id="hero" className="panel hero-panel" data-scene="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            <SplitChars>Lalitpur, Nepal · Available for creative roles</SplitChars>
          </p>
          <h1 className="hero-title">
            <span className="title-row">
              <SplitChars>Binil</SplitChars>
            </span>
            <span className="title-row outline">
              <SplitChars>Shrestha</SplitChars>
            </span>
          </h1>
          <SplitLines className="hero-lead">
            IT professional blending photo & video editing, digital content, and marketing to craft
            experiences that engage audiences and grow brands.
          </SplitLines>
          <div className="hero-cta">
            <MagneticButton href="#contact">Hire Me</MagneticButton>
            <MagneticButton href="#experience" variant="ghost">
              See My Work
            </MagneticButton>
          </div>
        </div>
        <div className="hero-stats">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className={`stat-card${stat.accent ? " accent" : ""}`}
              data-tilt
            >
              <strong {...(stat.count ? { "data-count": stat.value } : {})}>{stat.count ? 0 : stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>
      <div className="scroll-hint">
        <span>Scroll to explore</span>
        <i />
      </div>
    </section>
  );
}
