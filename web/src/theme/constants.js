export const COLORS = {
  background: {
    light: "#FEFBF4",
    dark: "#09192B",
  },
  primary: {
    light: "#09192B",
    dark: "#FEFBF4",
  },
  primary700: {
    light: "rgba(9, 25, 43, 0.7)",
    dark: "rgba(255, 255, 255, 0.7)",
  },
  secondary: {
    light: "#D9BF65",
    dark: "#D9BF65",
  },
  borderColor: {
    light: "rgba(9, 25, 43, 0.09)",
    dark: "#D9BF65",
  },
  /* Lines between list items, table rows and page parts. */
  line: {
    light: "rgba(9, 25, 43, 0.16)",
    dark: "rgba(254, 251, 244, 0.2)",
  },
  /* Secondary text, such as dates. */
  muted: {
    light: "#4A5563",
    dark: "#B4BCC6",
  },
  /* A gold that is dark enough to read on the light background. */
  accent: {
    light: "#735C13",
    dark: "#D9BF65",
  },
  /* Background of the summary box. */
  tint: {
    light: "#F6EED6",
    dark: "#0E2845",
  },
  /* Background of the band at the top of every page. */
  band: {
    light: "#09192B",
    dark: "#0E2845",
  },
  scrollbarColor: {
    light: "auto",
    dark: "var(--color-borderColor) var(--color-background)",
  },
  button: {
    light: "#09192B",
    dark: "#D9BF65",
  },
  buttonText: {
    light: "#FEFBF4",
    dark: "#09192B",
  },
  buttonHover: {
    light: "rgba(9, 25, 43, 0.93)",
    dark: "rgba(217, 191, 101, 0.9)",
  },
  modalBackground: {
    light: "#FEFEFE",
    dark: "#0E2845",
  },
  logoPrimaryColor: {
    light: "#09192B",
    dark: "#FEFBF4",
  },
  /* Below constants are used to display the prism.js theme. The colors of the theme are made a little
   * darker (light) or lighter (dark) where needed, so that every one has a contrast of at least 4.5:1
   * with the background of a code example.
   * */
  codeText: {
    light: "black",
    dark: "#f8f8f2",
  },
  textShadow: {
    light: "0 1px white",
    dark: "0 1px rgba(0, 0, 0, 0.3)",
  },
  codeTextShadowSelection: {
    light: "none",
    dark: "var(--color-textShadow)",
  },
  codeBackgroundSelection: {
    light: "#b3d4fc",
    dark: "var(--color-background)",
  },
  codeBorderRadius: {
    light: "0",
    dark: "0.3em",
  },
  codeBackground: {
    light: "#f5f2f0",
    dark: "#272822",
  },
  codeComment: {
    light: "#616f7d",
    dark: "#8292a2",
  },
  codePunctuation: {
    light: "#6c6c6c",
    dark: "#f8f8f2",
  },
  codeTokenProperty: {
    light: "#905",
    dark: "#fa4e8c",
  },
  codeTokenBoolean: {
    light: "var(--color-codeTokenProperty)",
    dark: "#ae81ff",
  },
  codeTokenSelector: {
    light: "#507800",
    dark: "#a6e22e",
  },
  codeTokenOperator: {
    light: "#8a6334",
    dark: "#f8f8f2",
  },
  codeTokenOperatorBackground: {
    light: "hsla(0, 0%, 100%, .5)",
    dark: "none",
  },
  codeTokenVariable: {
    light: "#976100",
    dark: "#f8f8f2",
  },
  codeTokenAtrule: {
    light: "#0073a5",
    dark: "#e6db74",
  },
  codeTokenKeyword: {
    light: "#0073a5",
    dark: "#66d9ef",
  },
  codeTokenFunction: {
    light: "#d02749",
    dark: "#e6db74",
  },
  codeTokenRegex: {
    light: "#976100",
    dark: "#fd971f",
  },
};

export const TRANSITION_TIMES = {
  background: {
    light: "0s",
    dark: "0.75s",
  },
};

export const COLOR_MODE_KEY = "color-mode";
export const INITIAL_COLOR_MODE_CSS_PROP = "--initial-color-mode";
