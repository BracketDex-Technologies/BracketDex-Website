import assert from "node:assert/strict";
import { test } from "node:test";

const baseUrl = process.env.SITE_TEST_URL ?? "http://localhost:3010";

async function getHtml(path) {
  const response = await fetch(new URL(path, baseUrl));
  assert.equal(response.status, 200, `${path} must render`);
  return response.text();
}

const routes = ["/", "/services", "/solutions", "/projects", "/about", "/faq", "/contact", "/privacy"];

test("every route renders one heading, a canonical link and breadcrumbs", async () => {
  for (const path of routes) {
    const html = await getHtml(path);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${path} has one h1`);
    assert.match(html, /<link rel="canonical" href="https:\/\/www\.bracketdex\.com/, path);
    assert.match(html, /"@type":"BreadcrumbList"/, path);
  }
});

test("the loader can find its landing spot and the page it releases", async () => {
  const html = await getHtml("/");
  assert.match(html, /class="bd-site-loader"/);
  assert.match(html, /id="site-content"/);
  const link = html.match(/<a[^>]*data-navbar-wordmark[\s\S]*?<\/a>/)?.[0];
  assert.ok(link, "navbar wordmark link");
  assert.match(link, /bracketdex-logo-regular-dark\.svg/);
  assert.match(link, /bracketdex-logo-regular-light\.svg/);
});

test("menu keeps every destination, contact keeps its form, FAQ keeps structured answers", async () => {
  const home = await getHtml("/");
  for (const path of ["/", "/services", "/solutions", "/projects", "/about", "/faq", "/contact"]) {
    assert.ok(home.includes(`href="${path}"`), `${path} is linked`);
  }
  assert.match(await getHtml("/contact"), /id="contact-form"/);
  assert.match(await getHtml("/faq"), /"@type":"FAQPage"/);
});

test("home shows the locked headline, the five-page menu and a labelled sample screen", async () => {
  const html = await getHtml("/");
  const heading = html.match(/<h1[\s\S]*?<\/h1>/)?.[0].replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  assert.equal(heading, "The systems behind growing businesses.");
  const menu = html.match(/<nav aria-label="Menu"[\s\S]*?<\/nav>/)?.[0] ?? "";
  for (const path of ["/services", "/projects", "/about", "/contact"]) assert.ok(menu.includes(`href="${path}"`), `${path} in menu`);
  assert.match(html, />Sample</);
  assert.match(html, /WiseMelon, one of them, works with 50\+ schools/);
});

test("home tells the one-order story as readable text", async () => {
  const text = (await getHtml("/")).replace(/<!-- -->/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  for (const line of ["One order. Five places.", "One order. One place.", "Excel sheet", "Follow up"]) {
    assert.ok(text.includes(line), line);
  }
});
