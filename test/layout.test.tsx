// A page's share image: named on the page, it reaches the head as og:image.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Layout } from "../src/layout";
import { site } from "../src/site";

const page = { path: "/services", title: "Services", description: "What we do." };
const shared = { ...page, image: "/images/share/services.jpg" };

test("a page with an image has og:image at the site's address and the large card; with no image or no address it has neither", (t) => {
  const url = site.url;
  t.after(() => { site.url = url; });
  site.url = "https://example.com";
  const withImage = String(<Layout page={shared} />);
  assert.match(withImage, /<meta property="og:image" content="https:\/\/example\.com\/images\/share\/services\.jpg"/);
  assert.match(withImage, /<meta name="twitter:card" content="summary_large_image"/);
  assert.doesNotMatch(String(<Layout page={page} />), /og:image|twitter:card/);
  site.url = "";
  assert.doesNotMatch(String(<Layout page={shared} />), /og:image|twitter:card/);
});

test("a page with menu: false keeps the name in the header and drops the menu links", (t) => {
  const nav = site.nav;
  t.after(() => { site.nav = nav; });
  site.nav = [{ label: "Services", href: "/services" }];
  assert.match(String(<Layout page={page} />), /<nav aria-label="Main">/);
  const lander = String(<Layout page={{ ...page, menu: false }} />);
  assert.doesNotMatch(lander, /<nav aria-label="Main">/);
  assert.match(lander, /aria-label="[^"]* home"/);
});

test("a page rendered per visit, named in live, is in the sitemap", async (t) => {
  const { default: app, live } = await import("../src/app");
  t.after(() => { live.length = 0; });
  live.push("/contact");
  assert.match(await (await app.request("/sitemap.xml")).text(), /<loc>\/contact<\/loc>/);
});
