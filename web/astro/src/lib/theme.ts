import {
  COLORS,
  TRANSITION_TIMES,
  COLOR_MODE_KEY,
  INITIAL_COLOR_MODE_CSS_PROP,
} from "../../../src/theme/constants.js";

/*
 * Runs in the head, before the first paint, so that a page never flashes in the wrong colors. It
 * does what `gatsby-ssr.js` did, and also keeps the switch: `window.__colorMode`.
 *
 * On a page load the colors are set at once. After a switch the background follows the time in
 * TRANSITION_TIMES: 0.75 seconds later when going to dark, at once when going to light.
 */
function setColorsByTheme(
  colors: Record<string, Record<string, string>>,
  transitionTimes: Record<string, Record<string, string>>,
  colorModeKey: string,
  colorModeCssProp: string,
) {
  const root = document.documentElement;

  function apply(colorMode: string, isPageLoad: boolean) {
    root.style.setProperty(colorModeCssProp, colorMode);
    Object.keys(colors).forEach((name) => {
      root.style.setProperty("--color-" + name, colors[name][colorMode]);
    });
    Object.keys(transitionTimes).forEach((name) => {
      const time = isPageLoad ? "0s" : transitionTimes[name][colorMode];
      root.style.setProperty("--transition-time-" + name, time);
    });
  }

  let persistedPreference = null;
  try {
    persistedPreference = localStorage.getItem(colorModeKey);
  } catch {
    /* Without access to the storage the choice of the device counts. */
  }
  const hasUsedToggle = persistedPreference === "light" || persistedPreference === "dark";
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let colorMode = hasUsedToggle ? (persistedPreference as string) : prefersDark ? "dark" : "light";

  apply(colorMode, true);

  (window as any).__colorMode = {
    get: () => colorMode,
    set(newValue: string) {
      colorMode = newValue;
      try {
        localStorage.setItem(colorModeKey, newValue);
      } catch {
        /* The switch still works for this page. */
      }
      apply(newValue, false);
    },
  };

  /* Only with the router of Astro: it replaces the attributes of <html>, and the colors with them. */
  document.addEventListener("astro:after-swap", () => apply(colorMode, true));
}

const args = [COLORS, TRANSITION_TIMES, COLOR_MODE_KEY, INITIAL_COLOR_MODE_CSS_PROP]
  .map((value) => JSON.stringify(value))
  .join(",");

export const themeScript = `(${setColorsByTheme})(${args})`;

/* Without JavaScript the script above never runs. These are the light colors for that case. */
export const fallbackStyles = `html{${Object.entries(COLORS)
  .map(([name, colorByTheme]) => `--color-${name}:${(colorByTheme as { light: string }).light};`)
  .join("")}}`;
