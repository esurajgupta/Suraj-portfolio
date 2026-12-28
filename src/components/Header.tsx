import { useEffect, useRef, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { navLinks, profile } from "../data/portfolio";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground">
      <nav
        aria-label="Main"
        className="shell flex min-h-16 flex-wrap items-center"
      >
        <a href="#main" className="wide mr-auto py-2 text-xl font-bold">
          {profile.name}
        </a>

        <ThemeToggle />

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-3 flex size-12 items-center justify-center text-2xl md:hidden"
        >
          {open ? <FaXmark aria-hidden /> : <FaBars aria-hidden />}
        </button>

        <ul
          id="nav-links"
          className={`${open ? "block" : "hidden"} w-full pb-4 md:flex md:w-auto md:gap-8 md:pb-0`}
        >
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 font-medium text-muted transition-colors hover:text-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
