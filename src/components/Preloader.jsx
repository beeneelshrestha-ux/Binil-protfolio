import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const onCompleteRef = useRef(onComplete);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      onCompleteRef.current();
      return undefined;
    }

    const obj = { value: 0 };
    const tween = gsap.to(obj, {
      value: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => setPercent(Math.round(obj.value)),
      onComplete: () => {
        gsap.to(".preloader", {
          opacity: 0,
          duration: 0.5,
          onComplete: () => onCompleteRef.current(),
        });
      },
    });

    return () => tween.kill();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-inner">
        <span className="preloader-label">Loading Experience</span>
        <div className="preloader-bar">
          <span className="preloader-fill" style={{ width: `${percent}%` }} />
        </div>
        <span className="preloader-percent">{percent}%</span>
      </div>
    </div>
  );
}
