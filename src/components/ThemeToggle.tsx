import { FaMoon, FaSun } from "react-icons/fa6";
import { setTheme, useTheme } from "../hooks/useTheme";

const ThemeToggle = () => {
  const next = useTheme() === "dark" ? "light" : "dark";
  const Icon = next === "dark" ? FaMoon : FaSun;

  return (
    <button
      type="button"
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      onClick={() => setTheme(next)}
      className="flex size-12 items-center justify-center rounded-xl text-xl transition-colors hover:bg-raised md:order-last md:-mr-3 md:ml-4"
    >
      <Icon aria-hidden />
    </button>
  );
};

export default ThemeToggle;
