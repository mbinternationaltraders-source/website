import test from "node:test";
import assert from "node:assert/strict";
import { contactMethod, referrerOrigin } from "../lib/analytics";
import { onlineEnquiriesConfigured } from "../lib/server/enquiry-config";

test("analytics only records fixed contact methods, never messages or destinations", () => {
  assert.equal(contactMethod("https://wa.me/923059617100?text=private%20request"), "whatsapp");
  assert.equal(contactMethod("mailto:buyer@example.com?body=private"), "email");
  assert.equal(contactMethod("tel:+123456789"), "phone");
  assert.equal(contactMethod("https://wa.me.attacker.example/?text=private"), null);
  assert.equal(contactMethod("javascript:alert(1)"), null);
  assert.equal(contactMethod("/products"), null);
  assert.equal(referrerOrigin("https://example.com/search?email=private#secret"), "https://example.com");
  assert.equal(referrerOrigin(""), "");
});

test("unconfigured and test-only submission services use direct contact instead", () => {
  const complete = {
    NEXT_PUBLIC_SITE_URL: "https://example.com",
    NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
    SUPABASE_SECRET_KEY: "test-placeholder",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "site-key-placeholder",
    TURNSTILE_SECRET_KEY: "secret-placeholder",
    RATE_LIMIT_SALT: "salt-placeholder",
  };
  assert.equal(onlineEnquiriesConfigured({}), false);
  assert.equal(onlineEnquiriesConfigured(complete), true);
  for (const key of Object.keys(complete)) {
    assert.equal(onlineEnquiriesConfigured({ ...complete, [key]: "" }), false, key);
  }
  assert.equal(onlineEnquiriesConfigured({ ...complete, NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA" }), false);
});
