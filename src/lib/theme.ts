export const THEME_STORAGE_KEY = "theme";

/** The site is dark by default; visitors can switch to light with the toggle. */
export const DEFAULT_THEME = "dark" as const;

/**
 * Render-blocking inline script for <head>: applies the saved theme (or the
 * default) before first paint so there is no light/dark flash.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.classList.toggle("dark",(t||"${DEFAULT_THEME}")==="dark")}catch(e){document.documentElement.classList.add("dark")}})()`;
