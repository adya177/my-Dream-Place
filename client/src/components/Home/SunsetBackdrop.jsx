import { useEffect, useRef, useState } from "react";

const STARS = [
  { x: "8%", y: "14%", size: 2, opacity: 0.7 },
  { x: "16%", y: "9%", size: 1.5, opacity: 0.55 },
  { x: "23%", y: "22%", size: 2.2, opacity: 0.8 },
  { x: "31%", y: "12%", size: 1.5, opacity: 0.6 },
  { x: "39%", y: "19%", size: 2, opacity: 0.75 },
  { x: "46%", y: "8%", size: 1.5, opacity: 0.5 },
  { x: "53%", y: "16%", size: 2.5, opacity: 0.85 },
  { x: "61%", y: "10%", size: 1.5, opacity: 0.65 },
  { x: "68%", y: "24%", size: 2, opacity: 0.7 },
  { x: "76%", y: "11%", size: 2.2, opacity: 0.8 },
  { x: "83%", y: "20%", size: 1.5, opacity: 0.55 },
  { x: "90%", y: "13%", size: 2, opacity: 0.75 },
  { x: "12%", y: "31%", size: 1.5, opacity: 0.5 },
  { x: "28%", y: "34%", size: 2, opacity: 0.65 },
  { x: "49%", y: "29%", size: 1.5, opacity: 0.55 },
  { x: "64%", y: "33%", size: 2, opacity: 0.7 },
  { x: "86%", y: "32%", size: 1.8, opacity: 0.65 },
  { x: "94%", y: "27%", size: 1.5, opacity: 0.5 },
];

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function detectLowPowerDevice() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;

  const nav = typeof navigator !== "undefined" ? navigator : null;
  const conn = nav?.connection || nav?.mozConnection || nav?.webkitConnection;
  if (conn?.saveData) return true;
  if (conn?.effectiveType && ["slow-2g", "2g", "3g"].includes(conn.effectiveType)) return true;

  if (typeof nav?.deviceMemory === "number" && nav.deviceMemory <= 2) return true;
  if (typeof nav?.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4 && window.innerWidth < 768) {
    return true;
  }
  return false;
}

export default function SunsetBackdrop() {
  const [isStatic, setIsStatic] = useState(detectLowPowerDevice);
  const goldenRef = useRef(null);
  const duskRef = useRef(null);
  const nightRef = useRef(null);
  const horizonGlowRef = useRef(null);
  const sunRef = useRef(null);
  const starsRef = useRef(null);
  const moonRef = useRef(null);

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
    const homeRoot = document.querySelector(".home-page");
    if (homeRoot) {
      homeRoot.classList.toggle("home-page--static", isStatic);
    }
    if (isStatic) return undefined;

    let maxScroll = 1;
    let rafId = 0;

    const measureScrollRange = () => {
      maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    };

    const applyProgress = () => {
      rafId = 0;
      const p = clamp(window.scrollY / maxScroll, 0, 1);

      const goldenOpacity = clamp(1 - p * 1.75, 0, 1);
      const duskOpacity = Math.sin(clamp(p * 1.18, 0, 1) * Math.PI);
      const nightOpacity = clamp((p - 0.32) / 0.68, 0, 1);
      const horizonOpacity = clamp(1 - Math.abs(p - 0.34) * 2.1, 0.12, 1) * clamp(1 - (p - 0.7) * 3.2, 0, 1);

      if (goldenRef.current) goldenRef.current.style.opacity = goldenOpacity.toFixed(3);
      if (duskRef.current) duskRef.current.style.opacity = duskOpacity.toFixed(3);
      if (nightRef.current) nightRef.current.style.opacity = nightOpacity.toFixed(3);
      if (horizonGlowRef.current) horizonGlowRef.current.style.opacity = horizonOpacity.toFixed(3);

      if (sunRef.current) {
        const sunDrop = p * 54;
        const sunDrift = Math.sin(p * Math.PI) * 3.5;
        const sunScale = 1 + p * 0.16;
        const sunOpacity = clamp(1 - Math.max(0, p - 0.62) * 3.2, 0, 1);
        sunRef.current.style.transform = `translate3d(${sunDrift.toFixed(2)}vw, ${sunDrop.toFixed(2)}vh, 0) scale(${sunScale.toFixed(3)})`;
        sunRef.current.style.opacity = sunOpacity.toFixed(3);
      }

      if (starsRef.current) {
        starsRef.current.style.opacity = clamp((p - 0.36) / 0.52, 0, 1).toFixed(3);
      }

      if (moonRef.current) {
        const moonProgress = clamp((p - 0.54) / 0.42, 0, 1);
        const moonY = (1 - moonProgress) * 28;
        moonRef.current.style.opacity = moonProgress.toFixed(3);
        moonRef.current.style.transform = `translate3d(0, ${moonY.toFixed(2)}px, 0)`;
      }
    };

    const scheduleFrame = () => {
      if (!rafId) rafId = window.requestAnimationFrame(applyProgress);
    };

    const handleResize = () => {
      measureScrollRange();
      scheduleFrame();
    };

    measureScrollRange();
    applyProgress();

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
    <div className={`sunset-sky ${isStatic ? "sunset-sky--static" : ""}`} aria-hidden="true">
      <div ref={goldenRef} className="sunset-sky__layer sunset-sky__layer--golden" />
      <div ref={duskRef} className="sunset-sky__layer sunset-sky__layer--dusk" />
      <div ref={nightRef} className="sunset-sky__layer sunset-sky__layer--night" />

      <div ref={starsRef} className="sunset-sky__stars">
        {STARS.map((star, index) => (
          <span
            key={index}
            className="sunset-sky__star"
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      <div ref={moonRef} className="sunset-sky__moon" />

      <div ref={sunRef} className="sunset-sky__sun">
        <span className="sunset-sky__sun-halo" />
        <span className="sunset-sky__sun-core" />
      </div>

      <div ref={horizonGlowRef} className="sunset-sky__horizon-glow" />

      <svg
        className="sunset-sky__ridge"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        focusable="false"
      >
        <path
          d="M0,185 C170,130 310,165 490,140 C680,115 830,175 1030,135 C1210,100 1330,145 1440,120 L1440,240 L0,240 Z"
          fill="rgba(15, 15, 24, 0.72)"
        />
        <path
          d="M0,205 C210,165 390,198 610,175 C820,152 1010,202 1230,172 C1340,158 1400,168 1440,178 L1440,240 L0,240 Z"
          fill="#09090b"
        />
      </svg>
    </div>
  );
}
