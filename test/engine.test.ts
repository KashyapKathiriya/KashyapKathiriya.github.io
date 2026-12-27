import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { createSearch } from "../src/engine/index.ts";

const docs = [
  { id: "db", fields: { name: "Ledger", stack: ["PostgreSQL", "Node.js"], text: ["Stores entries in Postgres.", "Retries failed webhooks."] } },
  { id: "hook", fields: { name: "Webhook tool", stack: ["Next.js"], text: ["Captures a webhook and sends it again."] } },
  { id: "map", fields: { name: "Atlas", stack: ["WebGL"], text: ["Draws <b>terrain</b> on the next page."] } },
];
const search = createSearch(docs, {
  weights: { name: 4, stack: 3, text: 1 },
  snippetFrom: ["text"],
  aliases: { postgres: "postgresql" },
});
const ids = (query: string) => search(query).map((hit) => hit.id);

test("a match in the name outranks one in the text", () => assert.deepEqual(ids("webhooks"), ["hook", "db"]));
test("aliases, plurals, case and .js endings fold together", () => {
  assert.deepEqual(ids("POSTGRES"), ["db"]);
  assert.deepEqual(ids("node"), ["db"]);
  assert.equal(ids("next")[0], "hook");
});
test("the word being typed matches as a prefix, earlier words do not", () => {
  assert.deepEqual(ids("webg"), ["map"]);
  assert.deepEqual(ids("webg ledger"), ["db"]);
});
test("-ies plurals fold, and a last stop word still works as a prefix", () => {
  const one = createSearch([{ id: "q", fields: { text: "one query for total" } }], { weights: { text: 1 }, snippetFrom: ["text"] });
  assert.equal(one("queries").length, 1);
  assert.equal(one("to").length, 1);
});
test("documents with more of the words come first", () => assert.equal(ids("webhook postgres")[0], "db"));
test("field shares add up to the score", () => {
  for (const hit of search("webhook postgres node")) {
    const sum = Object.values(hit.byField).reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(sum - hit.score) < 1e-9);
  }
});
test("the snippet is the best passage, returned whole and as plain text", () => {
  const [hit] = search("retries");
  assert.equal(hit.snippet.map((p) => p.text).join(""), "Retries failed webhooks.");
  assert.deepEqual(hit.snippet[0], { text: "Retries", match: true });
  assert.equal(search("terrain")[0].snippet.map((p) => p.text).join(""), docs[2].fields.text[0]);
});
test("nothing typed, stop words and odd input give no results", () => {
  for (const query of ["", "  ", "the", "((", "constructor", "zzz"]) assert.deepEqual(search(query), []);
});
test("the engine imports nothing outside its own folder", () => {
  for (const file of readdirSync("src/engine")) {
    for (const [, path] of readFileSync(`src/engine/${file}`, "utf8").matchAll(/from "(.+?)"/g)) assert.match(path, /^\.\//);
  }
});
