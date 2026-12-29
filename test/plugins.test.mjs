import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { HIDDEN } from "../scripts/validate.mjs";

const root = new URL("../plugins/", import.meta.url);

for (const plugin of readdirSync(root)) {
  test(`${plugin} can be read by Shamwari`, () => {
    const at = new URL(`${plugin}/`, root);
    const manifest = readFileSync(new URL("plugin.json", at), "utf8");
    assert.equal(JSON.parse(manifest).name, plugin);
    assert.ok(!HIDDEN.test(manifest), "plugin.json has hidden characters");
    for (const file of ["LICENSE", "README.md"]) assert.ok(existsSync(new URL(file, at)), file);
    const skills = readdirSync(new URL("skills/", at));
    assert.ok(skills.length > 0 && skills.length <= 30, "1 to 30 skills");
    for (const name of skills) {
      const skill = readFileSync(new URL(`skills/${name}/SKILL.md`, at), "utf8");
      assert.match(name, /^[a-z0-9-]{1,64}$/);
      assert.ok(skill.startsWith(`---\nname: ${name}\ndescription: `), `${name}: name, description`);
      // Shamwari refuses a longer skill.
      assert.ok(skill.length <= 14000, `${name} is ${skill.length} characters`);
      assert.ok(!HIDDEN.test(skill), `${name} has hidden characters`);
      assert.ok(!/\$Format:|~~|\$ARGUMENTS|CONNECTORS\.md/.test(skill), `${name}: leftovers`);
    }
  });
}
