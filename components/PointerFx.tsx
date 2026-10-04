"use client";

import { useEffect } from "react";

const PANEL_VARS = ["--px", "--py", "--rx", "--ry"];

// One delegated pointer listener for the whole page. It feeds CSS variables to:
//   .cursor-light  → the soft light that follows the cursor
//   .panel         → the highlight under the cursor
//   .panel.tilt    → the 3D tilt
// The styling itself lives in globals.css. Skipped on touch devices.
export default function PointerFx() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const light = document.querySelector<HTMLElement>(".cursor-light");
    let active: HTMLElement | null = null;

    const release = () => {
      PANEL_VARS.forEach((v) => active?.style.removeProperty(v));
      active = null;
    };

    const move = (e: PointerEvent) => {
      light?.style.setProperty("--mx", `${e.clientX}px`);
      light?.style.setProperty("--my", `${e.clientY}px`);

      const panel = (e.target as Element).closest<HTMLElement>(".panel");
      if (panel !== active) release();
      if (!panel) return;
      active = panel;

      const r = panel.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      panel.style.setProperty("--px", `${x}px`);
      panel.style.setProperty("--py", `${y}px`);
      if (panel.classList.contains("tilt")) {
        panel.style.setProperty("--ry", `${(x / r.width - 0.5) * 7}deg`);
        panel.style.setProperty("--rx", `${(0.5 - y / r.height) * 7}deg`);
      }
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, []);

  return null;
}
