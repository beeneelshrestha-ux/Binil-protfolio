import { navItems } from "../data/content";

export default function SideNav({ activeSection, onNavigate }) {
  return (
    <aside className="side-nav">
      <a
        className="brand-mark"
        href="#hero"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("hero");
        }}
      >
        BS
      </a>
      <nav aria-label="Section navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(item.id);
            }}
          >
            <span>{item.num}</span> {item.label}
          </a>
        ))}
      </nav>
      <div className="scroll-progress">
        <span className="scroll-progress-fill" />
      </div>
    </aside>
  );
}
