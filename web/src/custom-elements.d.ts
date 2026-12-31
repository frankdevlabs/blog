import type { DetailedHTMLProps, HTMLAttributes } from "react";

/* The elements of this website that React may write. */
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "fb-notes": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}
