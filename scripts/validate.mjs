// Checks .claude-plugin/marketplace.json against this repository's rules. No network and no dependencies.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const NAME = /^(?!.*(--|\.\.))[a-z0-9]([a-z0-9.-]{0,62}[a-z0-9])?$/;
const HOST = /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/;
const GITHUB = /^https:\/\/github\.com\/[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/;
const KINDS = ["skills", "mcp", "commands", "agents"];
const FIELDS = [
  "name",
  "displayName",
  "description",
  "category",
  "homepage",
  "repository",
  "license",
  "author",
  "source",
  "metadata",
];
// Invisible characters can hide instructions from a reviewer. Emoji may keep the two they are built with.
const UNSEEN =
  /[^\P{C}\n\t]|[\p{Zl}\p{Zp}]|\p{Default_Ignorable_Code_Point}|[\p{Zs}--\x20]|\u2800/v;
const EMOJI = /\p{Extended_Pictographic}\ufe0f?(\u200d\p{Extended_Pictographic}\ufe0f?)*/gu;
export const hidden = (text) => UNSEEN.test(text.replaceAll("\r\n", "\n").replace(EMOJI, ""));

/** Every text in a parsed JSON value, so that an escape such as "\u200b" is seen as the character it stands for. */
export const texts = (v) =>
  typeof v === "string"
    ? [v]
    : v !== null && typeof v === "object"
      ? Object.entries(v).flatMap(([k, x]) => [k, ...texts(x)])
      : [];

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const text = (v, max) => typeof v === "string" && v.trim().length > 0 && v.length <= max;

/** Every problem found, as plain sentences. An empty list means the file is good. */
export function problems(raw) {
  const out = [];
  if (hidden(raw)) out.push("The file contains hidden characters.");
  let list;
  try {
    list = JSON.parse(raw);
  } catch (e) {
    return [...out, `The file is not valid JSON: ${e.message}`];
  }
  if (texts(list).some(hidden)) out.push("A text in the file hides characters behind an escape.");
  if (!isObject(list) || !Array.isArray(list.plugins))
    return [...out, 'The file needs a "plugins" list.'];
  if (list.name !== "shamwari-marketplace")
    out.push('The marketplace name must stay "shamwari-marketplace".');
  if (!isObject(list.owner) || !text(list.owner.name, 100))
    out.push("The file needs an owner with a name.");

  const seen = new Set();
  list.plugins.forEach((p, i) => {
    const bad = (why) =>
      out.push(
        `Plugin ${isObject(p) && typeof p.name === "string" ? `"${p.name}"` : i + 1}: ${why}`,
      );
    if (!isObject(p)) return bad("must be an object.");
    // A closed list of fields: hooks, commands and the like would run code, and cannot be added in an entry.
    for (const key of Object.keys(p))
      if (!FIELDS.includes(key)) bad(`the field "${key}" is not allowed.`);
    if (typeof p.name !== "string" || !NAME.test(p.name))
      bad("the name must be 1 to 64 lowercase letters, digits, hyphens or periods.");
    else if (seen.has(p.name)) bad("the name is already in the list.");
    else seen.add(p.name);
    if (!text(p.displayName, 60)) bad("needs a displayName of at most 60 characters.");
    if (!text(p.description, 300)) bad("needs a description of at most 300 characters.");
    if (!text(p.license, 100)) bad("needs a license.");
    if (!isObject(p.author) || !text(p.author.name, 100)) bad("needs an author with a name.");
    if (typeof p.repository !== "string" || !GITHUB.test(p.repository))
      bad("the repository must be a https://github.com/owner/name address.");

    const s = p.source;
    if (!isObject(s) || !["url", "git-subdir"].includes(s.source))
      bad('the source type must be "url" or "git-subdir".');
    else {
      if (s.url !== `${p.repository}.git`)
        bad('the source url must be the repository address with ".git" at the end.');
      if (typeof s.sha !== "string" || !/^[0-9a-f]{40}$/.test(s.sha))
        bad("the source must be fixed to a full 40-character commit (sha).");
      if ("ref" in s) bad("the source must not name a branch or tag (ref), only a commit.");
      if (
        s.source === "git-subdir" &&
        (!text(s.path, 200) || s.path.startsWith("/") || /[\\]|(^|\/)\.\.?(\/|$)/.test(s.path))
      )
        bad("the source path must stay inside the repository.");
    }

    const m = p.metadata;
    if (!isObject(m)) return bad("needs metadata.");
    if (!text(m.canSee, 300))
      bad("metadata.canSee must say in plain words what the plugin can see.");
    if (
      !Array.isArray(m.contains) ||
      !m.contains.length ||
      m.contains.some((k) => !KINDS.includes(k))
    )
      bad(`metadata.contains must list one or more of: ${KINDS.join(", ")}.`);
    const hosts = Array.isArray(m.mcpHosts) ? m.mcpHosts : [];
    if (hosts.some((h) => typeof h !== "string" || !HOST.test(h)))
      bad("metadata.mcpHosts must hold plain host names.");
    if ((Array.isArray(m.contains) && m.contains.includes("mcp")) !== hosts.length > 0)
      bad("metadata.mcpHosts must name every MCP host, and only when the plugin has one.");
  });
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const found = problems(
    readFileSync(new URL("../.claude-plugin/marketplace.json", import.meta.url), "utf8"),
  );
  for (const p of found) console.error(p);
  if (found.length) process.exit(1);
  console.log("marketplace.json is valid");
}
