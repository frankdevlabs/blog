/* What scripts of this website and the script of Personal Analytics put on `window`. */
interface Window {
  /* The switch between light and dark, from the script in the head (src/lib/theme.ts). */
  __colorMode: { get: () => string; set: (mode: string) => void };
  /* From the analytics script, if it is loaded. */
  trackEvent?: (name: string, data: Record<string, unknown>) => void;
}
