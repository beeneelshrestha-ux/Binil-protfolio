import { useEffect, useRef } from "react";
import { createThreeScene } from "../lib/threeScene";

export function useThreeScene(ready) {
  const canvasRef = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    if (!ready || !canvasRef.current) return undefined;

    apiRef.current = createThreeScene(canvasRef.current);

    return () => {
      apiRef.current?.destroy();
      apiRef.current = null;
    };
  }, [ready]);

  return { canvasRef, apiRef };
}
