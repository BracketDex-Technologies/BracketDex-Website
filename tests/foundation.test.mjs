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

test("home has the four services with sample pictures and links", async () => {
  const text = (await getHtml("/")).replace(/<!-- -->/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  for (const line of ["CRM", "ERP", "AI automation", "Custom software", "See ERP in detail", "Schedule PDF"]) {
    assert.ok(text.includes(line), line);
  }
});

test("home explains how a project runs in four steps", async () => {
  const text = (await getHtml("/")).replace(/<!-- -->/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  for (const line of ["From first call to daily use.", "Understand", "Design", "Build", "Support", "We need from you"]) {
    assert.ok(text.includes(line), line);
  }
});

test("home ends with short questions and one clear way to start", async () => {
  const html = await getHtml("/");
  const text = html.replace(/<!-- -->/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  for (const line of ["Before you call us.", "Will my team be able to use it?", "Let’s build it.", "Start a project"]) {
    assert.ok(text.includes(line), line);
  }
  assert.equal((html.match(/<details/g) ?? []).length, 5);
  assert.ok(html.includes('href="tel:+918605589062"'), "phone link");
});

test("services page has a part for each service and Home links to it", async () => {
  const home = await getHtml("/");
  const html = await getHtml("/services");
  for (const id of ["crm", "erp", "ai", "custom"]) {
    assert.ok(home.includes(`href="/services#${id}"`), `Home links to ${id}`);
    assert.match(html, new RegExp(`<section[^>]*id="${id}"`));
  }
  const text = html.replace(/<!-- -->/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  for (const line of ["What we build, and when you need it.", "Cloud and DevOps", "Not sure which one you need?"]) {
    assert.ok(text.includes(line), line);
  }
});

test("work page tells four projects in full and lists the rest", async () => {
  const html = await getHtml("/projects");
  assert.equal((html.match(/<article/g) ?? []).length, 4);
  const text = html.replace(/<!-- -->/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  for (const line of ["Work we have built.", "WiseMelon", "ReManage Society", "Samavet", "NativeBerry", "More work", "QuoteFlow", "Kiosk Learning Lab"]) {
    assert.ok(text.includes(line), line);
  }
});

test("about page says who we are and how we work, with no unproven claim", async () => {
  const html = await getHtml("/about");
  const text = html.replace(/<!-- -->/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  for (const line of ["The people behind the systems.", "How we work", "We write it down.", "GreenPune", "Come talk to us in Hinjawadi, Pune."]) {
    assert.ok(text.includes(line), line);
  }
  assert.ok(!html.includes("8×"), "old growth claim is gone");
});
