import { useSyncExternalStore } from "react";

const preference = "(prefers-reduced-motion: reduce)";

function subscribe(notify: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

// Keep the catalog's initial SVG markup identical on the server and during hydration.
export function useProductReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(preference).matches, () => false);
}
