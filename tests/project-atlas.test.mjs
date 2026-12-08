import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";

const base = process.env.SITE_TEST_URL ?? "http://127.0.0.1:3101";
async function dataModule(path) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

test("Project Atlas keeps the complete portfolio and offers context navigation", async () => {
  const res = await fetch(`${base}/projects`);
  assert.equal(res.status, 200);
  const html = await res.text();
  const text = html.replace(/<[^>]+>/g, "");
  assert.ok(text.includes("Different contexts. Useful systems."));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((html.match(/data-project-card(?:=|\s|>)/g) ?? []).length, 25);
  assert.equal((html.match(/data-atlas-context=/g) ?? []).length, 5);
  assert.match(html, /aria-label="Project context"/);
  assert.match(text, /All sectors · 25 projects/);
  for (const name of ["Hutashna CRM", "City2trip", "Rotary Rotaract Event Ticketing System", "Army Real Estate", "Ark Associates", "Raj Defense", "CBG Plant 3D"]) {
    assert.ok(text.includes(name), `${name} appears in the portfolio`);
    assert.ok(html.includes(`/contact?project=${encodeURIComponent(name)}`), `${name} has a project enquiry link`);
  }
  assert.match(html, /href="\/contact\?topic=project-brief"/);
  assert.match(html, /aria-label="Primary navigation"/);
  assert.match(html, /aria-label="Footer navigation"/);
  assert.doesNotMatch(html, /Book Consultation/);
});

test("portfolio items retain their original Atlas context and selected projects also appear in automation", async () => {
  const { caseStudies } = await dataModule("../src/content/case-studies.ts");
  const { projectCategories, projectMatchesCategory } = await dataModule("../src/content/project-categories.ts");
  const contexts = projectCategories.filter((name) => name !== "All");
  const automationProjects = new Map([
    ["WiseMelon", "Education"],
    ["Smart Tap AI", "Business & operations"],
    ["CA CRM Automation", "CRM & professional services"],
  ]);
  assert.equal(caseStudies.length, 25);
  for (const study of caseStudies) {
    const memberships = contexts.filter((context) => projectMatchesCategory(study.category, context, study.name));
    const originalContext = automationProjects.get(study.name);
    if (originalContext) {
      assert.deepEqual(new Set(memberships), new Set([originalContext, "AI & automation"]), study.name);
    } else {
      assert.equal(memberships.length, 1, study.name);
    }
    assert.ok(projectMatchesCategory(study.category, "All", study.name));
  }
  for (const context of contexts) assert.ok(caseStudies.some((study) => projectMatchesCategory(study.category, context, study.name)), context);
});

test("Atlas orbital illustrations load individually", async () => {
  for (const asset of ["education", "operations", "crm", "community", "automation"]) {
    const res = await fetch(`${base}/media/project-atlas/${asset}.png`);
    assert.equal(res.status, 200, asset);
    assert.deepEqual([...new Uint8Array(await res.arrayBuffer()).slice(0, 8)], [137,80,78,71,13,10,26,10]);
  }
});
