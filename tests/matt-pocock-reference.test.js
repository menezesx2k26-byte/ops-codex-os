const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const pin = 'fe3b143d813e0d9f0b22531e4e4c5f239745d643';
test('Matt Pocock is a pinned reference, routed on demand rather than auto-installed', () => {
  const router = read('skills/reuse-first-router/SKILL.md');
  const doc = read('docs/integrations/matt-pocock-skills.md');
  assert.match(router, /docs\/integrations\/matt-pocock-skills\.md/);
  assert.ok(doc.includes(pin));
  const paths = ['engineering/domain-modeling', 'engineering/retro',
    'productivity/writing-for-agents', 'engineering/improve-codebase-architecture',
    'engineering/wayfinder'];
  for (const skill of paths) {
    assert.ok(doc.includes(`https://github.com/mattpocock/skills/blob/${pin}/skills/${skill}/SKILL.md`), skill);
  }
  assert.doesNotMatch(read('scripts/install.ps1'), /mattpocock\/skills/i);
  assert.doesNotMatch(read('global/AGENTS.md'), /mattpocock\/skills/i);
});
