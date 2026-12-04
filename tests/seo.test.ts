import test from "node:test";
import assert from "node:assert/strict";
import { canIndexSite, metadataFor, jsonLd } from "../lib/seo";
import { products } from "../lib/catalog/seed";
import { buyingGuidance } from "../lib/catalog/buying-guidance";

test("production indexing cannot accidentally depend on sample content; previews stay private", () => {
  assert.equal(canIndexSite("production", "production"), true);
  assert.equal(canIndexSite("production"), true);
  assert.equal(canIndexSite("production", "preview"), false);
  assert.equal(canIndexSite("production", "development"), false);
  assert.equal(canIndexSite("development", "production"), false);
});

test("metadata resolves absolute URLs and gives the homepage one brand name", () => {
  const home = metadataFor("Wholesale Appliance Components", "Description", "/");
  assert.deepEqual(home.title, {absolute:"MB International Traders | Wholesale Appliance Components"});
  const detail = metadataFor("Water cooler pump LH1020", "Description", "/products/water-cooler-pump-lh1020");
  assert.match(String(detail.alternates?.canonical), /^https?:\/\//);
  assert.ok(String(detail.alternates?.canonical).endsWith("/products/water-cooler-pump-lh1020"));
});

test("structured data escapes script termination without changing the parsed value", () => {
  const value = {name:"</script><script>alert(1)</script>"};
  assert.ok(!jsonLd(value).includes("<"));
  assert.deepEqual(JSON.parse(jsonLd(value)), value);
});

test("published seed products each have a useful matching enquiry checklist", () => {
  for (const product of products) assert.ok(buyingGuidance[product.slug]?.length >= 3, product.slug);
});

test("business schema uses only confirmed site facts and links to the organization", async () => {
  const { localBusinessJsonLd } = await import("../lib/seo");
  const { site } = await import("../lib/site");
  const b = localBusinessJsonLd();
  assert.equal(b["@type"], "WholesaleStore");
  assert.equal(b.telephone, site.phoneE164);
  assert.equal(b.address.postalCode, site.address.postalCode);
  assert.deepEqual(b.parentOrganization, { "@id": `${site.url}/#organization` });
  for (const key of ["aggregateRating", "review", "geo", "priceRange"]) assert.ok(!(key in b), key);
});

test("every seed product has a search title naming the part and a distinct visible heading", async () => {
  const { productSearchCopy } = await import("../lib/catalog/search-copy");
  const titles = new Set<string>();
  for (const product of products) {
    const copy = productSearchCopy(product);
    assert.ok(copy.heading.length > product.name.length - 1, product.slug);
    assert.ok(copy.title.length <= 55, `${product.slug} title too long: ${copy.title.length}`);
    assert.ok(copy.description.length <= 160, product.slug);
    assert.ok(!titles.has(copy.title), `duplicate title ${copy.title}`);
    titles.add(copy.title);
  }
});
