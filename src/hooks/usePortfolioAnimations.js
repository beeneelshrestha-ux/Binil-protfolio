import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function usePortfolioAnimations({ ready, contentRef, threeApiRef, onSectionChange }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!ready || !contentRef.current) return undefined;

    gsap.registerPlugin(ScrollTrigger);

    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        smoothTouch: false,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll(".split-chars").forEach((el) => {
      const text = el.textContent;
      el.textContent = "";
      text.split("").forEach((char) => {
        const span = document.createElement("span");
        span.className = "char";
        span.textContent = char === " " ? "\u00A0" : char;
        el.appendChild(span);
      });
    });

    if (!prefersReducedMotion) {
      gsap.from(".hero-kicker .char, .hero-title .char", {
        yPercent: 120,
        opacity: 0,
        rotateX: -70,
        stagger: 0.035,
        duration: 1,
        ease: "power4.out",
        delay: 0.2,
      });

      gsap.from(".hero-lead, .hero-cta", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.55,
        ease: "power3.out",
      });
    }

    gsap.utils.toArray(".split-lines").forEach((block) => {
      if (block.closest(".hero-panel")) return;
      if (prefersReducedMotion) return;

      gsap.from(block, {
        scrollTrigger: { trigger: block, start: "top 85%" },
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });
    });

    gsap.to(".scroll-progress-fill", {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: contentRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    ScrollTrigger.create({
      trigger: contentRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        threeApiRef.current?.setScrollProgress(self.progress);
      },
    });

    gsap.utils.toArray(".reveal-card").forEach((card, i) => {
      if (prefersReducedMotion) return;
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 88%" },
        y: 60,
        opacity: 0,
        rotateX: -8,
        duration: 0.85,
        delay: (i % 3) * 0.06,
        ease: "power3.out",
      });
    });

    gsap.utils.toArray(".skill-bar-track span").forEach((bar) => {
      const width = bar.dataset.width || "80";
      gsap.fromTo(
        bar,
        { width: "0%" },
        {
          width: `${width}%`,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: bar, start: "top 90%" },
        }
      );
    });

    if (!prefersReducedMotion) {
      gsap.from(".timeline-line", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: { trigger: ".timeline", start: "top 75%" },
      });

      gsap.from(".timeline-dot", {
        scale: 0,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ".timeline-item", start: "top 80%" },
      });

      gsap.from(".stat-card", {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.8,
      });

      gsap.from(".scroll-hint", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 1.2,
      });

      gsap.to(".scroll-hint i", {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 0.9,
        ease: "sine.inOut",
      });

      gsap.to(".hero-panel", {
        scrollTrigger: {
          trigger: ".hero-panel",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: 120,
        opacity: 0.35,
      });
    }

    gsap.utils.toArray("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
        onUpdate: () => {
          el.textContent = Math.round(counter.val);
        },
      });
    });

    ["hero", "about", "skills", "experience", "education", "contact"].forEach((id) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top center",
        end: "bottom center",
        onEnter: () => onSectionChange(id),
        onEnterBack: () => onSectionChange(id),
      });
    });

    const magneticElements = document.querySelectorAll("[data-magnetic]");
    const tiltElements = document.querySelectorAll("[data-tilt]");
    const magneticHandlers = [];
    const tiltHandlers = [];

    if (!prefersReducedMotion) {
      magneticElements.forEach((el) => {
        const onMove = (event) => {
          const rect = el.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.35, ease: "power3.out" });
        };
        const onLeave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        magneticHandlers.push({ el, onMove, onLeave });
      });

      if (!window.matchMedia("(pointer: coarse)").matches) {
        tiltElements.forEach((card) => {
          const onMove = (event) => {
            const rect = card.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width - 0.5;
            const py = (event.clientY - rect.top) / rect.height - 0.5;
            gsap.to(card, {
              rotateY: px * 10,
              rotateX: -py * 10,
              transformPerspective: 900,
              duration: 0.35,
              ease: "power2.out",
            });
          };
          const onLeave = () => {
            gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
          };
          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
          tiltHandlers.push({ el: card, onMove, onLeave });
        });
      }
    }

    const glow = document.querySelector(".cursor-glow");
    let glowHandler;
    if (glow && !prefersReducedMotion && !window.matchMedia("(pointer: coarse)").matches) {
      glowHandler = (event) => {
        gsap.to(glow, {
          x: event.clientX,
          y: event.clientY,
          duration: 0.35,
          ease: "power3.out",
        });
      };
      window.addEventListener("pointermove", glowHandler);
    } else {
      glow?.remove();
    }

    ScrollTrigger.refresh();

    const anchorHandler = (event) => {
      const anchor = event.currentTarget;
      const href = anchor.getAttribute("href");
      if (!href?.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -20 });
      else target.scrollIntoView({ behavior: "smooth" });
    };

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", anchorHandler);
    });

    return () => {
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.removeEventListener("click", anchorHandler);
      });
      magneticHandlers.forEach(({ el, onMove, onLeave }) => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
      tiltHandlers.forEach(({ el, onMove, onLeave }) => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
      if (glowHandler) window.removeEventListener("pointermove", glowHandler);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.globalTimeline.clear();
    };
  }, [ready, contentRef, threeApiRef, onSectionChange]);

  return lenisRef;
}

export function scrollToSection(lenisRef, targetId, onCloseMenu) {
  const target = document.getElementById(targetId);
  if (!target) return;
  if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -20 });
  else target.scrollIntoView({ behavior: "smooth" });
  onCloseMenu?.();
}
