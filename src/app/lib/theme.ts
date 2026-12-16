// Theme choice: "light", "dark" or "system" (follow the device). Stored in localStorage.
export type ThemeMode = "light" | "dark" | "system";

const KEY = "theme";
const EVENT = "themechange";

function media() {
  return window.matchMedia("(prefers-color-scheme: dark)");
}

export function readMode(): ThemeMode {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

export function applyMode(mode: ThemeMode) {
  const dark = mode === "dark" || (mode === "system" && media().matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

export function setMode(mode: ThemeMode) {
  try {
    localStorage.setItem(KEY, mode);
  } catch {}
  applyMode(mode);
  window.dispatchEvent(new Event(EVENT));
}

// For useSyncExternalStore: re-render on a new choice, and re-apply when the device
// switches between light and dark while "system" is selected.
export function subscribe(callback: () => void) {
  const onSystem = () => {
    if (readMode() === "system") applyMode("system");
    callback();
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  media().addEventListener("change", onSystem);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
    media().removeEventListener("change", onSystem);
  };
}

// Runs in <head> before the page paints, so there is no white flash on a dark page.
export const themeScript = `(function(){try{var m=localStorage.getItem("${KEY}");var d=m==="dark"||(m!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var e=document.documentElement;if(d)e.classList.add("dark");e.style.colorScheme=d?"dark":"light"}catch(_){}})();`;
