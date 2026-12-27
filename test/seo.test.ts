import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { projects } from "../src/data/projects.ts";
import { site } from "../src/data/site.ts";

test("search snippets are short enough to show in full", () => {
  assert.ok(site.description.length <= 160, "home description");
  for (const p of projects) assert.ok(p.summary.length <= 160, p.slug);
});

test("every project has a share image and a screenshot for the sitemap", () => {
  for (const p of projects) {
    assert.ok(existsSync(`public/og/${p.slug}.jpg`), p.slug);
    assert.ok(existsSync(`public/shots/${p.cover.file}-light-2080.webp`), p.slug);
  }
});
