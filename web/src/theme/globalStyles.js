import React from "react"; // eslint-disable-line no-unused-vars
import { Global, css } from "@emotion/react";

const GlobalStyles = () => {
  return (
    <Global
      styles={css`
        /* Usage of fonts:
          We are loading all fonts locally instead of the Google CDN as described here:
          https://www.gatsbyjs.com/blog/how-to-add-custom-fonts-to-gatsby

          Current fonts:
          - Ubuntu: 300,400,500,700 (http://google-webfonts-helper.herokuapp.comubuntu?subsets=latin)
          - Raleway:300,400,400i,500,700 (http://google-webfonts-helper.herokuapp.com/fonts/raleway?subsets=latin)

           Fonts are locally stored in the 'static/fonts' folder. Raleway 500 comes from the npm package @fontsource/raleway.
        */
        @font-face {
          font-family: "Ubuntu";
          font-style: normal;
          font-weight: 300;
          font-display: swap;
          src: url("/fonts/ubuntu-v20-latin-300.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        @font-face {
          font-family: "Ubuntu";
          font-style: normal;
          font-weight: 300;
          font-display: swap;
          src: url("/fonts/ubuntu-v20-latin-300.woff") format("woff"); /* Chrome 6+, Firefox 3.6+, IE 9+, Safari 5.1+ */
        }

        /* ubuntu-regular - latin */
        @font-face {
          font-family: "Ubuntu";
          font-style: normal;
          font-weight: 400;
          font-display: swap;
          src: url("/fonts/ubuntu-v20-latin-regular.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        @font-face {
          font-family: "Ubuntu";
          font-style: normal;
          font-weight: 400;
          font-display: swap;
          src: url("/fonts/ubuntu-v20-latin-regular.woff") format("woff"); /* Chrome 6+, Firefox 3.6+, IE 9+, Safari 5.1+ */
        }

        /* ubuntu-500 - latin */
        @font-face {
          font-family: "Ubuntu";
          font-style: normal;
          font-weight: 500;
          font-display: swap;
          src: url("/fonts/ubuntu-v20-latin-500.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        @font-face {
          font-family: "Ubuntu";
          font-style: normal;
          font-weight: 500;
          font-display: swap;
          src: url("/fonts/ubuntu-v20-latin-500.woff") format("woff"); /* Chrome 6+, Firefox 3.6+, IE 9+, Safari 5.1+ */
        }

        /* ubuntu-700 - latin */
        @font-face {
          font-family: "Ubuntu";
          font-style: normal;
          font-weight: 700;
          font-display: swap;
          src: url("/fonts/ubuntu-v20-latin-700.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        @font-face {
          font-family: "Ubuntu";
          font-style: normal;
          font-weight: 700;
          font-display: swap;
          src: url("/fonts/ubuntu-v20-latin-700.woff") format("woff"); /* Chrome 6+, Firefox 3.6+, IE 9+, Safari 5.1+ */
        }

        /* raleway-300 - latin */
        @font-face {
          font-family: "Raleway";
          font-style: normal;
          font-weight: 300;
          font-display: swap;
          src: url("/fonts/raleway-v28-latin-300.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        @font-face {
          font-family: "Raleway";
          font-style: normal;
          font-weight: 300;
          font-display: swap;
          src: url("/fonts/raleway-v28-latin-300.woff") format("woff"); /* Chrome 6+, Firefox 3.6+, IE 9+, Safari 5.1+ */
        }

        /* raleway-regular - latin */
        @font-face {
          font-family: "Raleway";
          font-style: normal;
          font-weight: 400;
          font-display: swap;
          src: url("/fonts/raleway-v28-latin-regular.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        @font-face {
          font-family: "Raleway";
          font-style: normal;
          font-weight: 400;
          font-display: swap;
          src: url("/fonts/raleway-v28-latin-regular.woff") format("woff"); /* Chrome 6+, Firefox 3.6+, IE 9+, Safari 5.1+ */
        }

        /* raleway-500 - latin */
        @font-face {
          font-family: "Raleway";
          font-style: normal;
          font-weight: 500;
          font-display: swap;
          src: url("/fonts/raleway-latin-500.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        /* raleway-700 - latin */
        @font-face {
          font-family: "Raleway";
          font-style: normal;
          font-weight: 700;
          font-display: swap;
          src: url("/fonts/raleway-v28-latin-700.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        @font-face {
          font-family: "Raleway";
          font-style: normal;
          font-weight: 700;
          font-display: swap;
          src: url("/fonts/raleway-v28-latin-700.woff") format("woff"); /* Chrome 6+, Firefox 3.6+, IE 9+, Safari 5.1+ */
        }

        /* raleway-italic - latin */
        @font-face {
          font-family: "Raleway";
          font-style: italic;
          font-weight: 400;
          font-display: swap;
          src: url("/fonts/raleway-v28-latin-italic.woff2") format("woff2"); /* Chrome 26+, Opera 23+, Firefox 39+ */
        }

        @font-face {
          font-family: "Raleway";
          font-style: italic;
          font-weight: 400;
          font-display: swap;
          src: url("/fonts/raleway-v28-latin-italic.woff") format("woff"); /* Chrome 6+, Firefox 3.6+, IE 9+, Safari 5.1+ */
        }

        /*
            Global styles below:
         */

        :root {
          --transition-ease-in-out: 0.2s ease-in-out;
          --gutter: clamp(20px, 4.5vw, 60px);
        }

        *,
        *::after,
        *::before {
          margin: 0;
          padding: 0;
          box-sizing: inherit;
        }
        *::selection {
          color: #09192b;
          background: var(--color-secondary);
        }
        html {
          scrollbar-color: var(--color-scrollbarColor);
          font-size: 62.5%;
        }
        body {
          background: var(--color-background);
          color: var(--color-primary);
          transition-delay: var(--transition-time-background);
          box-sizing: border-box;
          font-family: "Raleway", sans-serif;
          font-size: 1.8rem;
          line-height: 1.6;
          font-weight: 500;
          font-style: normal;
          font-variant-numeric: lining-nums;
          text-rendering: optimizeLegibility;
        }
        select {
          outline: 0;
        }
        button,
        [type="button"],
        [type="reset"],
        [type="submit"] {
          -webkit-appearance: button;
          background: transparent;
          border: none;
          color: inherit;
          cursor: pointer;
        }
        a:focus-visible,
        button:focus-visible {
          outline: 3px solid var(--color-secondary);
          outline-offset: 3px;
        }

        /* Centers the content and keeps it off the edges of the screen. */
        .wrap {
          max-width: 1160px;
          margin-right: auto;
          margin-left: auto;
          padding-right: var(--gutter);
          padding-left: var(--gutter);
        }

        /* The navy band at the top of every page. It is dark in both color modes, so the text colors
           are fixed here. */
        .band {
          --color-primary: #fefbf4;
          --color-muted: #c9ced5;
          --color-line: rgba(254, 251, 244, 0.28);
          --color-accent: #d9bf65;
          background: var(--color-band);
          color: var(--color-primary);
        }

        h1,
        h2,
        h3,
        h4 {
          font-family: "Ubuntu", sans-serif;
          line-height: 1.25;
        }
        h1.page-title {
          font-weight: 700;
          font-size: clamp(3.4rem, 4.8vw, 5.8rem);
          line-height: 1.1;
          letter-spacing: -0.04em;
          text-wrap: balance;
          overflow-wrap: break-word;
        }
        .lead {
          font-size: clamp(1.9rem, 1.8vw, 2.2rem);
          max-width: 760px;
          text-wrap: pretty;
        }
        .lead p:not(:last-child) {
          margin-bottom: 1.4rem;
        }
        h2.section-title {
          font-weight: 700;
          font-size: clamp(2.8rem, 3vw, 3.6rem);
          letter-spacing: -0.03em;
        }
        h2.sidebar-title {
          font-weight: 700;
          font-size: 2.1rem;
        }
        .meta {
          font-family: "Ubuntu", sans-serif;
          font-weight: 400;
          font-size: 1.5rem;
          line-height: 1.5;
          color: var(--color-muted);
        }
        .post-link {
          font-family: "Ubuntu", sans-serif;
          font-weight: 500;
          font-size: 1.8rem;
          line-height: 1.4;
        }
        .post-link:hover {
          text-decoration: underline var(--color-secondary) 3px;
          text-underline-offset: 4px;
        }

        /* Text from Sanity: articles, the about page and the privacy page. */
        .prose {
          line-height: 1.75;
          max-width: 688px;
          overflow-wrap: break-word;
        }
        .prose p {
          margin-bottom: 2rem;
        }
        .prose h1,
        .prose h2 {
          font-weight: 700;
          font-size: clamp(2.4rem, 2.4vw, 2.9rem);
          letter-spacing: -0.02em;
          margin: 4.4rem 0 1.2rem;
          text-wrap: balance;
        }
        .prose h3 {
          font-weight: 500;
          font-size: 2rem;
          line-height: 1.4;
          margin: 3rem 0 0.8rem;
        }
        .prose h4 {
          font-weight: 500;
          font-size: 1.8rem;
          line-height: 1.4;
          margin: 2.6rem 0 0.4rem;
        }
        .prose > :first-child,
        .prose > div:first-child > :first-child {
          margin-top: 0;
        }
        .prose ul,
        .prose ol {
          padding-left: 2.4rem;
          margin: 0 0 2rem;
        }
        .prose li:not(:last-child) {
          margin-bottom: 0.8rem;
        }
        .prose li > ul,
        .prose li > ol {
          margin: 0.8rem 0 0;
        }

        figcaption {
          font-family: "Ubuntu", sans-serif;
          font-size: 1.5rem;
          line-height: 1.5;
          color: var(--color-muted);
          margin-top: 0.8rem;
        }
        a {
          text-decoration: none;
          &:link {
            color: inherit;
            cursor: pointer;
          }
          &:visited {
            color: inherit;
            cursor: pointer;
          }
        }
        a.anchor,
        button.anchor {
          box-shadow: var(--color-secondary) 0px -0.12em 0px 0px inset;
          transition:
            box-shadow 0.2s ease-in-out,
            color 0.2s ease-in-out;
          &:hover {
            box-shadow: var(--color-secondary) 0px -1.5em 0px 0px inset;
            color: #09192b;
          }
        }
        code {
          background: var(--color-codeBackground);
          font-family: Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace;
        }
        .code-container {
          margin-bottom: 2.6rem;
          font-size: 1.6rem;
        }

        /* Adaption of PrismJS 1.23.0 with css variables and dark theme support
        https://prismjs.com/download.html#themes=prism&languages=markup+css+clike+javascript */

        /**
         * prism.js default theme for JavaScript, CSS and HTML
         * Based on dabblet (http://dabblet.com)
         * @author Lea Verou
        */
        code[class*="language-"],
        pre[class*="language-"] {
          color: var(--color-codeText);
          background: none;
          text-shadow: var(--color-textShadow);
          font-family: Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace;
          font-size: 1em;
          text-align: left;
          white-space: pre;
          word-spacing: normal;
          word-break: normal;
          word-wrap: normal;
          line-height: 1.5;

          -moz-tab-size: 4;
          -o-tab-size: 4;
          tab-size: 4;

          -webkit-hyphens: none;
          -moz-hyphens: none;
          -ms-hyphens: none;
          hyphens: none;
        }

        pre[class*="language-"]::-moz-selection,
        pre[class*="language-"] ::-moz-selection,
        code[class*="language-"]::-moz-selection,
        code[class*="language-"] ::-moz-selection {
          text-shadow: var(--color-codeTextShadowSelection);
          background: var(--color-codeBackgroundSelection);
        }

        pre[class*="language-"]::selection,
        pre[class*="language-"] ::selection,
        code[class*="language-"]::selection,
        code[class*="language-"] ::selection {
          text-shadow: var(--color-codeTextShadowSelection);
          background: var(--color-codeBackgroundSelection);
        }

        @media print {
          code[class*="language-"],
          pre[class*="language-"] {
            text-shadow: var(--color-codeTextShadowSelection);
          }
        }

        /* Code blocks */
        pre[class*="language-"] {
          padding: 1em;
          margin: 0.5em 0;
          overflow: auto;
          border-radius: var(--color-codeBorderRadius);
        }

        :not(pre) > code[class*="language-"],
        pre[class*="language-"] {
          background: var(--color-codeBackground);
        }

        /* Inline code */
        :not(pre) > code[class*="language-"] {
          padding: 0.1em;
          border-radius: 0.3em;
          white-space: normal;
        }

        .token.comment,
        .token.prolog,
        .token.doctype,
        .token.cdata {
          color: var(--color-codeComment);
        }

        .token.punctuation {
          color: var(--color-codePunctuation);
        }

        .token.namespace {
          opacity: 0.7;
        }

        .token.property,
        .token.tag,
        .token.constant,
        .token.symbol,
        .token.deleted {
          color: var(--color-codeTokenProperty);
        }

        .token.boolean,
        .token.number {
          color: var(--color-codeTokenBoolean);
        }

        .token.selector,
        .token.attr-name,
        .token.string,
        .token.char,
        .token.builtin,
        .token.inserted {
          color: var(--color-codeTokenSelector);
        }
        .token.operator,
        .token.entity,
        .token.url,
        .language-css .token.string,
        .style .token.string {
          color: var(--color-codeTokenOperator);
          /* This background color was intended by the author of this theme. */
          background: var(--color-codeTokenOperatorBackground);
        }

        .token.variable {
          color: var(--color-codeTokenVariable);
        }

        .token.atrule,
        .token.attr-value {
          color: var(--color-codeTokenAtrule);
        }

        .token.keyword {
          color: var(--color-codeTokenKeyword);
        }

        .token.function,
        .token.class-name {
          color: var(--color-codeTokenFunction);
        }

        .token.regex,
        .token.important {
          color: var(--color-codeTokenRegex);
        }

        .token.important,
        .token.bold {
          font-weight: bold;
        }
        .token.italic {
          font-style: italic;
        }

        .token.entity {
          cursor: help;
        }
      `}
    />
  );
};

export default GlobalStyles;
