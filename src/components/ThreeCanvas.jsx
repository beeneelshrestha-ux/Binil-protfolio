import { forwardRef } from "react";

const ThreeCanvas = forwardRef(function ThreeCanvas(_, ref) {
  return <canvas id="three-canvas" ref={ref} aria-hidden="true" />;
});

export default ThreeCanvas;
