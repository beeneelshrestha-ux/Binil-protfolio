import { navItems } from "../data/content";

export default function MobileMenu({ open, activeSection, onToggle, onNavigate }) {
  return (
    <>
      <button
        className={`mobile-menu-btn${open ? " open" : ""}`}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span />
        <span />
      </button>

      <div className={`mobile-drawer${open ? " open" : ""}`}>
        <nav aria-label="Mobile navigation">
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
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
