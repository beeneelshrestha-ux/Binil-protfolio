import { useCallback, useRef, useState } from "react";
import Preloader from "./components/Preloader";
import ThreeCanvas from "./components/ThreeCanvas";
import CursorGlow from "./components/CursorGlow";
import Marquee from "./components/Marquee";
import SideNav from "./components/SideNav";
import MobileMenu from "./components/MobileMenu";
import Footer from "./components/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import { useThreeScene } from "./hooks/useThreeScene";
import { scrollToSection, usePortfolioAnimations } from "./hooks/usePortfolioAnimations";

export default function App() {
  const [ready, setReady] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const contentRef = useRef(null);
  const { canvasRef, apiRef } = useThreeScene(ready);
  const lenisRef = usePortfolioAnimations({
    ready,
    contentRef,
    threeApiRef: apiRef,
    onSectionChange: setActiveSection,
  });

  const handleNavigate = useCallback(
    (sectionId) => {
      scrollToSection(lenisRef, sectionId, () => setMenuOpen(false));
    },
    [lenisRef]
  );

  return (
    <>
      {!ready && <Preloader onComplete={() => setReady(true)} />}
      <ThreeCanvas ref={canvasRef} />
      {ready && <CursorGlow />}
      <Marquee />
      <SideNav activeSection={activeSection} onNavigate={handleNavigate} />
      <MobileMenu
        open={menuOpen}
        activeSection={activeSection}
        onToggle={() => setMenuOpen((open) => !open)}
        onNavigate={handleNavigate}
      />

      <main id="smooth-content" ref={contentRef}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
