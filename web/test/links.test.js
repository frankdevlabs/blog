import test from "node:test";
import assert from "node:assert/strict";
import { getOwnPath } from "../src/lib/links.js";

test("an address on this website gives its path", () => {
  assert.equal(getOwnPath("https://franksblog.nl/dossiers/nis2/"), "/dossiers/nis2/");
  assert.equal(
    getOwnPath("https://www.franksblog.nl/dossiers/nis2/#tijdlijn"),
    "/dossiers/nis2/#tijdlijn",
  );
  assert.equal(getOwnPath("http://franksblog.nl"), "/");
  assert.equal(getOwnPath("https://franksblog.nl/blog/?pagina=2"), "/blog/?pagina=2");
});

test("an address elsewhere gives nothing", () => {
  assert.equal(getOwnPath("https://github.com/frankdevlabs/nis2-2022-2555"), null);
  assert.equal(getOwnPath("https://franksblog.nl.example.com/dossiers/"), null);
  assert.equal(getOwnPath("https://admin.franksblog.nl/"), null);
  assert.equal(getOwnPath("mailto:iemand@franksblog.nl"), null);
});

test("what is no address gives nothing", () => {
  assert.equal(getOwnPath("/dossiers/nis2/"), null);
  assert.equal(getOwnPath(""), null);
  assert.equal(getOwnPath(undefined), null);
});
