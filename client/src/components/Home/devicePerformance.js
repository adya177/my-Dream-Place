export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function detectLowPowerDevice() {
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
