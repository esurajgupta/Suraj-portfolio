import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const KEY = "theme";
const root = document.documentElement;
const listeners = new Set<() => void>();

/** Colours the mobile browser bar to match the page. */
const syncBrowserBar = () => {
  const { backgroundColor } = getComputedStyle(root);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", backgroundColor);
};

const apply = (theme: Theme) => {
  root.dataset.theme = theme;
  syncBrowserBar();
  listeners.forEach((notify) => notify());
};

// index.html has already set the theme by the time this runs.
syncBrowserBar();

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
};

export const useTheme = () =>
  useSyncExternalStore(
    subscribe,
    (): Theme => (root.dataset.theme === "dark" ? "dark" : "light"),
  );

/** Switches the theme and remembers it for the next visit. */
export const setTheme = (theme: Theme) => {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage is blocked: the choice lasts until the page reloads.
  }
  apply(theme);
};
