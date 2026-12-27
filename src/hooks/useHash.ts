import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

export const useHash = () =>
  useSyncExternalStore(subscribe, () => window.location.hash);

/** Removes the hash without scrolling or adding a history entry. */
export const clearHash = () => {
  history.replaceState(null, "", location.pathname + location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
};
