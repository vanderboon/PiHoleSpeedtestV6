"use strict";

// Runs synchronously in <head> so the first paint already uses the theme.
// The Pi-hole wrapper page passes its web theme as ?theme=<name>.
(() => {
  const PIHOLE_THEMES = {
    "default-auto": "auto",
    "default-light": "light",
    "default-dark": "dark",
    "default-darker": "dark",
    "high-contrast": "light",
    "high-contrast-dark": "dark",
  };
  const requested = new URLSearchParams(window.location.search).get("theme");
  const mode = Object.prototype.hasOwnProperty.call(PIHOLE_THEMES, requested)
    ? PIHOLE_THEMES[requested]
    : "lcars";
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function apply() {
    if (mode === "lcars") {
      root.dataset.theme = "lcars";
    } else {
      const scheme = mode === "auto" ? (prefersDark.matches ? "dark" : "light") : mode;
      root.dataset.theme = `pihole-${scheme}`;
    }
    window.dispatchEvent(new Event("pihole-speedtest-theme"));
  }

  apply();
  if (mode === "auto") prefersDark.addEventListener("change", apply);
})();
