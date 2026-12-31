import type { ReactNode } from "react";

/* Links to share a page. `children` is the sentence before the links. */
const Share = ({ href, title, children }: { href: string; title: string; children: ReactNode }) => {
  const url = encodeURIComponent(href);
  const text = encodeURIComponent(`${title} ${href}`);
  return (
    <p className="meta">
      {children}{" "}
      <a
        className="anchor"
        target="_blank"
        rel="noopener noreferrer external"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
      >
        LinkedIn
      </a>{" "}
      of{" "}
      <a
        className="anchor"
        target="_blank"
        rel="noopener noreferrer external"
        href={`https://api.whatsapp.com/send?text=${text}`}
      >
        WhatsApp
      </a>
    </p>
  );
};

export default Share;
