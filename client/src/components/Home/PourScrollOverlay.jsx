import { useEffect, useRef, useState } from "react";
import { clamp, detectLowPowerDevice } from "./devicePerformance";

const BUBBLES = [
  { left: "11%", size: 6, delay: "0s", duration: "9s" },
  { left: "24%", size: 9, delay: "-3s", duration: "11s" },
  { left: "39%", size: 5, delay: "-6s", duration: "8.5s" },
  { left: "58%", size: 8, delay: "-2s", duration: "10.5s" },
  { left: "73%", size: 6, delay: "-5s", duration: "9.5s" },
  { left: "88%", size: 10, delay: "-1.5s", duration: "12s" },
];

const WAVE_PATH_BACK =
  "M0,44 C180,14 360,74 540,44 C720,14 900,74 1080,44 C1260,14 1440,74 1620,44 C1800,14 1980,74 2160,44 C2340,14 2520,74 2700,44 L2880,44 L2880,120 L0,120 Z";
const WAVE_PATH_FRONT =
  "M0,56 C180,84 360,24 540,56 C720,84 900,24 1080,56 C1260,84 1440,24 1620,56 C1800,84 1980,24 2160,56 C2340,84 2520,24 2700,56 L2880,56 L2880,120 L0,120 Z";

export default function PourScrollOverlay() {
  const [isStatic, setIsStatic] = useState(detectLowPowerDevice);
  const fillRef = useRef(null);
  const shimmerRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncStaticMode = () => setIsStatic(detectLowPowerDevice());
    media?.addEventListener?.("change", syncStaticMode);
    window.addEventListener("resize", syncStaticMode, { passive: true });
    return () => {
      media?.removeEventListener?.("change", syncStaticMode);
      window.removeEventListener("resize", syncStaticMode);
    };
  }, []);

  useEffect(() => {
    if (isStatic) return undefined;

    let maxScroll = 1;
    let rafId = 0;

    const measure = () => {
      maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    };

    const updateLiquid = () => {
      rafId = 0;
      const p = clamp(window.scrollY / maxScroll, 0, 1);
      // Rise smoothly from 93% (gentle shoreline peek at top) to -6% (full immersive fill at bottom)
      const translateY = 93 - p * 99;
      if (fillRef.current) {
        fillRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}%, 0)`;
      }
      if (shimmerRef.current) {
        shimmerRef.current.style.opacity = (0.35 + p * 0.55).toFixed(3);
      }
    };

    const scheduleFrame = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateLiquid);
    };

    const handleResize = () => {
      measure();
      scheduleFrame();
    };

    measure();
    updateLiquid();

    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) resizeObserver.observe(document.documentElement);

    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, [isStatic]);

  return (
    <div className={`pour-liquid ${isStatic ? "pour-liquid--static" : ""}`} aria-hidden="true">
      <div ref={fillRef} className="pour-liquid__fill">
        <div className="pour-liquid__waves">
          <svg
            className="pour-liquid__wave pour-liquid__wave--back"
            viewBox="0 0 2880 120"
            preserveAspectRatio="none"
            focusable="false"
          >
            <path d={WAVE_PATH_BACK} fill="rgba(18, 42, 58, 0.38)" />
          </svg>
          <svg
            className="pour-liquid__wave pour-liquid__wave--front"
            viewBox="0 0 2880 120"
            preserveAspectRatio="none"
            focusable="false"
          >
            <defs>
              <linearGradient id="pourWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(133, 208, 202, 0.26)" />
                <stop offset="50%" stopColor="rgba(15, 118, 110, 0.34)" />
                <stop offset="100%" stopColor="rgba(133, 208, 202, 0.26)" />
              </linearGradient>
            </defs>
            <path d={WAVE_PATH_FRONT} fill="url(#pourWaveGrad)" />
          </svg>
        </div>

        <div className="pour-liquid__body">
          <div ref={shimmerRef} className="pour-liquid__shimmer" />
          {BUBBLES.map((bubble, index) => (
            <span
              key={index}
              className="pour-liquid__bubble"
              style={{
                left: bubble.left,
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                animationDelay: bubble.delay,
                animationDuration: bubble.duration,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
