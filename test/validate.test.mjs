import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { problems } from "../scripts/validate.mjs";

const raw = readFileSync(new URL("../.claude-plugin/marketplace.json", import.meta.url), "utf8");
const withPlugin = (change) => {
  const list = JSON.parse(raw);
  change(list.plugins[0], list);
  return problems(JSON.stringify(list));
};

test("the published list is valid", () => assert.deepEqual(problems(raw), []));

for (const [what, change, why] of [
  ["a branch instead of a commit", (p) => (p.source.ref = "main"), /branch or tag/],
  ["a short commit", (p) => (p.source.sha = "bac5343"), /40-character/],
  [
    "a source that is not the named repository",
    (p) => (p.source.url = "https://github.com/someone/else.git"),
    /source url/,
  ],
  [
    "a path outside the repository",
    (p) => (p.source.path = "plugins/../../x"),
    /inside the repository/,
  ],
  ["a command source", (p) => (p.source = { source: "command", command: "sh x" }), /source type/],
  ["hooks", (p) => (p.hooks = {}), /"hooks" is not allowed/],
  ["an MCP plugin that hides its host", (p) => (p.metadata.mcpHosts = []), /every MCP host/],
  [
    "an address with a path as a host",
    (p) => (p.metadata.mcpHosts = ["mcp.mzizi.dev/x"]),
    /plain host names/,
  ],
  ["no word on what it can see", (p) => delete p.metadata.canSee, /canSee/],
  ["the same name twice", (p, list) => list.plugins.push({ ...p }), /already in the list/],
  ["a badly formed name", (p) => (p.name = "Bad--Name"), /the name must be/],
]) {
  test(`refuses ${what}`, () => assert.match(withPlugin(change).join("\n"), why));
}

test("refuses hidden characters and broken JSON", () => {
  assert.match(
    problems(raw.replace("Build apps", "Build\u200b apps")).join("\n"),
    /hidden characters/,
  );
  assert.match(problems("{").join("\n"), /not valid JSON/);
});
