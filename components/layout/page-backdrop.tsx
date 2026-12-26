"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";

const Galaxy = dynamic(() => import("@/components/backgrounds/galaxy"), {
  ssr: false,
});
const motionQuery =
  "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const snapshot = () => window.matchMedia(motionQuery).matches;
const serverSnapshot = () => false;

export function PageBackdrop() {
  const animate = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const { resolvedTheme } = useTheme();
  return (
    <div
      aria-hidden="true"
      data-galaxy-backdrop
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <Galaxy
        key={animate ? "animated" : "still"}
        density={1}
        glowIntensity={0.3}
        flareIntensity={1}
        starSpeed={0.5}
        mouseRepulsion
        mouseInteraction={animate}
        clickWarp={animate}
        intro={animate}
        disableAnimation={!animate}
        layers={animate ? 4 : 2}
        dpr={animate ? 2 : 1}
        lightMode={resolvedTheme === "light"}
        transparent
      />
    </div>
  );
}
