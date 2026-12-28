import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const KEY = "theme";
const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

const savedTheme = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

/** Colours the mobile browser bar to match the page, not the system setting. */
const syncBrowserBar = () => {
  const { backgroundColor } = getComputedStyle(root);
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => (meta.content = backgroundColor));
};

const apply = (theme: Theme) => {
  root.dataset.theme = theme;
  syncBrowserBar();
  listeners.forEach((notify) => notify());
};

// index.html has already set the theme by the time this runs.
syncBrowserBar();

// Follow the system setting until the visitor picks a theme.
systemDark.addEventListener("change", ({ matches }) => {
  if (!savedTheme()) apply(matches ? "dark" : "light");
});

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
