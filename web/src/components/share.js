import React from "react"; // eslint-disable-line no-unused-vars

const SocialLink = ({ href, children }) => (
  <a className="anchor" target="_blank" href={href} rel="noopener noreferrer external">
    {children}
  </a>
);

const Share = ({ href, title, children }) => {
  const url = encodeURIComponent(href);
  const text = encodeURIComponent(`${title} ${href}`);
  return (
    <p className="meta">
      {children}{" "}
      <SocialLink href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}>
        LinkedIn
      </SocialLink>{" "}
      of <SocialLink href={`https://api.whatsapp.com/send?text=${text}`}>WhatsApp</SocialLink>
    </p>
  );
};

export default Share;
