import { useEffect } from "react";

/** Pauses the border light on boxes that are off screen, to save battery. */
export const usePauseOffscreen = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-offscreen", !isIntersecting);
      }
    });
    document
      .querySelectorAll("main .panel")
      .forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);
};
