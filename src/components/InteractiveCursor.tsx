import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Custom cursor reticle scoped strictly to the Dubbing section (#dubbing).
 * Completely hidden everywhere else on the page.
 */
export function InteractiveCursor() {
  const [enabled, setEnabled] = useState(false);
  const [inDubbing, setInDubbing] = useState(false);
  const [cursorMode, setCursorMode] = useState<"default" | "pointer" | "poster" | "lamp">("default");
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const smoothX = useSpring(mouseX, { stiffness: 440, damping: 32, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 440, damping: 32, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setInDubbing(false);
        return;
      }

      const insideDubbing = Boolean(target.closest("#dubbing"));
      setInDubbing(insideDubbing);

      if (!insideDubbing) return;

      const customZone = target.closest<HTMLElement>("[data-cursor]");
      if (customZone) {
        const val = customZone.dataset.cursor as "poster" | "lamp" | "pointer";
        setCursorMode(val || "pointer");
      } else if (target.closest("a, button")) {
        setCursorMode("pointer");
      } else {
        setCursorMode("default");
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);
    const onLeave = () => setInDubbing(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const ringScale = !inDubbing
    ? 0
    : isPressed
      ? 0.78
      : cursorMode === "lamp"
        ? 2.15
        : cursorMode === "poster"
          ? 1.75
          : cursorMode === "pointer"
            ? 1.4
            : 1;

  const ringColor =
    cursorMode === "lamp"
      ? "border-[#FFD166] bg-[#FFD166]/20"
      : cursorMode === "poster"
        ? "border-[#06D6A0] bg-[#06D6A0]/15"
        : "border-[#FFD166]/85 bg-[#FFD166]/10";

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: ringScale,
          opacity: inDubbing ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
        className={`fixed top-0 left-0 flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors duration-150 ${ringColor}`}
      >
        <span className="h-2 w-2 rounded-full bg-[#FFD166]" />
      </motion.div>
    </div>
  );
}
