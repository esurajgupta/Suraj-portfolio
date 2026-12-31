import { useEffect, useRef, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { navLinks, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import ThemeToggle from "./ThemeToggle";

const sectionIds = navLinks.map(({ href }) => href.slice(1));

const Header = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(sectionIds);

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
    <header className="sticky top-0 z-40 border-b border-line bg-ground/90 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="shell flex min-h-18 flex-wrap items-center"
      >
        <a
          href="#main"
          className="mr-auto flex items-center gap-3 py-2 text-xl font-bold tracking-tight lg:mr-8"
        >
          <img src="/favicon.svg" alt="" width={32} height={32} />
          {profile.name}
        </a>

        <ul
          id="nav-links"
          className={`${open ? "block" : "hidden"} order-last w-full pb-4 lg:order-none lg:mr-auto lg:flex lg:w-auto lg:gap-1 lg:pb-0`}
        >
          {navLinks.map(({ label, href }) => {
            const current = href === `#${active}`;
            return (
              <li key={href}>
                <a
                  href={href}
                  aria-current={current ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:text-ink max-lg:-mx-3 ${
                    current ? "bg-raised text-ink" : "text-muted"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
          <li className="pt-2 sm:hidden">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Get in touch
            </a>
          </li>
        </ul>

        <ThemeToggle />
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="btn btn-primary ml-2 min-h-11 px-4 max-sm:hidden"
        >
          Get in touch
        </a>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-3 flex size-12 items-center justify-center text-2xl sm:ml-2 lg:hidden"
        >
          {open ? <FaXmark aria-hidden /> : <FaBars aria-hidden />}
        </button>
      </nav>
    </header>
  );
};

export default Header;
