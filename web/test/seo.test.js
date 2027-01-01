import test from "node:test";
import assert from "node:assert/strict";
import {
  MODIFIED_PROPERTY,
  getArticleSchema,
  getNewest,
  getPerson,
  getPostModified,
  getProfileSchema,
  getWebsiteSchema,
  isRevised,
  readModified,
  toJsonLd,
} from "../src/lib/seo.js";

const HOME = "https://franksblog.nl";

test("a post without a revision was last changed on the day it was published", () => {
  const post = { publishedAt: "2023-11-29T09:00:00.000Z" };

  assert.equal(getPostModified(post), "2023-11-29");
  assert.equal(isRevised(post), false);
});

test("a revised post was last changed on the day of the revision", () => {
  const post = { publishedAt: "2021-03-08T09:00:00.000Z", updatedAt: "2027-01-12" };

  assert.equal(getPostModified(post), "2027-01-12");
  assert.equal(isRevised(post), true);
});

test("a revision on or before the day of publication does not count", () => {
  const sameDay = { publishedAt: "2021-03-08T09:00:00.000Z", updatedAt: "2021-03-08" };
  const earlier = { publishedAt: "2021-03-08T09:00:00.000Z", updatedAt: "2020-01-01" };

  assert.equal(getPostModified(sameDay), "2021-03-08");
  assert.equal(isRevised(sameDay), false);
  assert.equal(getPostModified(earlier), "2021-03-08");
  assert.equal(isRevised(earlier), false);
});

test("the newest date skips what is missing", () => {
  assert.equal(
    getNewest(["2026-12-30", undefined, "2027-01-01", null, "2023-11-29"]),
    "2027-01-01",
  );
  assert.equal(getNewest([undefined]), undefined);
});

test("the author is the same person on every page", () => {
  const person = getPerson(HOME);

  assert.equal(person.name, "Frank de Vries");
  assert.equal(person.url, "https://franksblog.nl/about/");
  assert.ok(person.sameAs.includes("https://www.linkedin.com/in/devriesfr/"));
  assert.deepEqual(getArticleSchema({ homePage: HOME, path: "/a/", title: "A" }).author, person);
  assert.deepEqual(getWebsiteSchema({ homePage: HOME }).publisher, person);
  assert.equal(getProfileSchema({ homePage: HOME }).mainEntity["@id"], person["@id"]);
});

test("the data of a post holds its title, its address and both dates", () => {
  const schema = getArticleSchema({
    homePage: HOME,
    path: "/blog/2021/03/de-handleiding/",
    title: "De handleiding",
    description: "Een samenvatting.",
    published: "2021-03-08T09:00:00.000Z",
    modified: "2027-01-12",
  });

  assert.equal(schema["@type"], "BlogPosting");
  assert.equal(schema.headline, "De handleiding");
  assert.equal(schema.url, "https://franksblog.nl/blog/2021/03/de-handleiding/");
  assert.equal(schema.datePublished, "2021-03-08T09:00:00.000Z");
  assert.equal(schema.dateModified, "2027-01-12");
});

test("without a date of change the data repeats the date of publication", () => {
  const schema = getArticleSchema({
    homePage: HOME,
    path: "/a/",
    title: "A",
    published: "2023-06-24",
  });

  assert.equal(schema.dateModified, "2023-06-24");
});

test("a change is never dated before the publication", () => {
  const schema = getArticleSchema({
    homePage: HOME,
    path: "/a/",
    title: "A",
    published: "2021-03-08T09:51:39.464Z",
    modified: "2021-03-08",
  });

  assert.equal(schema.dateModified, "2021-03-08T09:51:39.464Z");
});

test("the data holds no empty fields", () => {
  const schema = getArticleSchema({ homePage: HOME, type: "Article", path: "/a/", title: "A" });

  assert.equal(schema["@type"], "Article");
  for (const name of ["description", "datePublished", "dateModified", "image"]) {
    assert.equal(name in schema, false, name);
  }
});

test("a title cannot end the script that holds the data", () => {
  const text = toJsonLd({ headline: "Wat doet </script><script>alert(1)</script>?" });

  assert.equal(text.includes("<"), false);
  assert.equal(JSON.parse(text).headline, "Wat doet </script><script>alert(1)</script>?");
});

test("the date of the last change is read from the head of a built page", () => {
  const head = (tags) => `<!doctype html><html><head>${tags}</head><body></body></html>`;

  assert.equal(
    readModified(head(`<meta property="${MODIFIED_PROPERTY}" content="2027-01-01">`)),
    "2027-01-01",
  );
  assert.equal(
    readModified(head(`<meta content="2026-12-30" property="${MODIFIED_PROPERTY}"/>`)),
    "2026-12-30",
  );
  assert.equal(readModified(head(`<meta property="og:title" content="2027-01-01">`)), undefined);
  assert.equal(
    readModified(head(`<meta property="${MODIFIED_PROPERTY}" content="gisteren">`)),
    undefined,
  );
});
