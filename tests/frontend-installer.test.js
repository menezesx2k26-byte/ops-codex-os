const { execFileSync, spawnSync } = require("node:child_process");
const assert = require("node:assert/strict");
const { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { test } = require("node:test");

const script = join(__dirname, "../scripts/install-frontend-director.mjs");

test("installs the three frontend skills and reuses an identical installation", t => {
  const target = mkdtempSync(join(tmpdir(), "director-install-"));
  t.after(() => rmSync(target, { recursive: true, force: true }));
  const install = () => execFileSync(process.execPath, [script, target], { encoding: "utf8" });

  assert.match(install(), /Installed frontend-director/);
  for (const name of ["frontend-director", "frontend-quality-reviewer", "reuse-first-router"]) {
    assert.deepEqual(readFileSync(join(target, name, "SKILL.md")), readFileSync(join(__dirname, "../skills", name, "SKILL.md")));
  }
  assert.ok(existsSync(join(target, "frontend-director/scripts/resolve-ui-from-image.ps1")));
  assert.match(install(), /Already installed: frontend-director/);
});

test("a modified existing skill is protected before additional skills are installed", t => {
  const target = mkdtempSync(join(tmpdir(), "director-conflict-"));
  t.after(() => rmSync(target, { recursive: true, force: true }));
  const folder = join(target, "frontend-quality-reviewer");
  mkdirSync(folder);
  const file = join(folder, "SKILL.md");
  writeFileSync(file, "local changes");
  const result = spawnSync(process.execPath, [script, target], { encoding: "utf8" });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Existing skill differs:.*frontend-quality-reviewer/);
  assert.equal(readFileSync(file, "utf8"), "local changes");
  assert.equal(existsSync(join(target, "frontend-director")), false);
});
