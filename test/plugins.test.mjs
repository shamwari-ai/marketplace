import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { hidden, texts } from "../scripts/validate.mjs";

const root = new URL("../plugins/", import.meta.url);
const ALLOWED = /^(plugin\.json|LICENSE|README\.md|skills\/[a-z0-9-]{1,64}\/SKILL\.md)$/;

test("hidden characters are found, and ordinary text and emoji are not", () => {
  for (const code of [
    0x00, 0x0d, 0xa0, 0xad, 0x34f, 0x61c, 0x115f, 0x180e, 0x200b, 0x200d, 0x2028, 0x202e, 0x206a,
    0x2800, 0x3164, 0xe000, 0xfe01, 0xfe0f, 0xfeff, 0xfffa, 0xe0041, 0xe0100, 0x100000,
  ])
    assert.ok(hidden(`a${String.fromCodePoint(code)}b`), code.toString(16));
  for (const ok of ["a\tb\r\nc", "é ≠ — ┌ 你好", "🟢 ⚠️ 👩‍💻", "ñ"]) assert.ok(!hidden(ok), ok);
  assert.ok(texts(JSON.parse('{"a":["\\u200b"]}')).some(hidden));
});

for (const plugin of readdirSync(root).filter((name) => !name.startsWith("."))) {
  test(`${plugin} can be read by Shamwari`, () => {
    const at = new URL(`${plugin}/`, root);
    const files = readdirSync(at, { recursive: true }).filter((f) =>
      statSync(new URL(f, at)).isFile(),
    );
    for (const file of files) {
      assert.match(file, ALLOWED, `${plugin} may not hold ${file}`);
      const text = readFileSync(new URL(file, at), "utf8");
      assert.ok(!hidden(text), `${file} has hidden characters`);
      assert.ok(
        !/\$Format:|<!--/.test(text),
        `${file} has text that GitHub changes or a page hides`,
      );
    }
    for (const file of ["plugin.json", "LICENSE", "README.md"])
      assert.ok(files.includes(file), `${plugin} needs ${file}`);
    const manifest = JSON.parse(readFileSync(new URL("plugin.json", at), "utf8"));
    assert.equal(manifest.name, plugin);
    assert.ok(!texts(manifest).some(hidden), "plugin.json hides characters behind an escape");
    const skills = readdirSync(new URL("skills/", at));
    assert.ok(skills.length > 0 && skills.length <= 30, "1 to 30 skills");
    for (const name of skills) {
      const skill = readFileSync(new URL(`skills/${name}/SKILL.md`, at), "utf8");
      assert.ok(
        skill.startsWith(`---\nname: ${name}\ndescription: `),
        `${name}: name, description`,
      );
      // Shamwari refuses a longer skill.
      assert.ok(skill.length <= 14000, `${name} is ${skill.length} characters`);
      assert.ok(!/~~|\$ARGUMENTS|CONNECTORS\.md/.test(skill), `${name}: leftovers`);
    }
  });
}

test("no .gitattributes, which can make GitHub change a file it hands out", () => {
  const found = readdirSync(new URL("..", import.meta.url), { recursive: true }).filter(
    (f) => !f.startsWith(".git/") && /(^|\/)\.gitattributes$/.test(f),
  );
  assert.deepEqual(found, []);
});
