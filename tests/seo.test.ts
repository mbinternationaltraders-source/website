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
