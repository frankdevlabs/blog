/**
 * Tells a link to this website from a link to another one.
 *
 * In the CMS a link in a text is a full address, also when it points to a page of this website, such
 * as another dossier. Such a link opens in the same tab and needs no mark as an external link.
 */
const OWN_HOSTS = ["franksblog.nl", "www.franksblog.nl"];

/* The path on this website that the address points to, or null for an address elsewhere. */
export const getOwnPath = (href) => {
  let url;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol) || !OWN_HOSTS.includes(url.hostname)) return null;
  return `${url.pathname}${url.search}${url.hash}`;
};
