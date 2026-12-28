import { useEffect, useState } from "react";

/** The id of the section in the middle of the screen, or "". Pass a constant array. */
export const useActiveSection = (ids: readonly string[]) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          setActive((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? "" : current;
          });
      },
      // Shrinks the watched area to a thin line across the screen.
      { rootMargin: "-45% 0px -54%" },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
};
