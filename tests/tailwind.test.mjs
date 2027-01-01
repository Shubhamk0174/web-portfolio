import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import postcss from 'postcss';

test('the only stylesheet is the Tailwind entry and theme', () => {
  const styles = readdirSync('src', { recursive: true }).filter((file) =>
    /\.(css|scss|sass|less)$/.test(file),
  );
  assert.deepEqual(styles, [join('app', 'globals.css')]);
  const sheet = postcss.parse(readFileSync('src/app/globals.css', 'utf8'));
  const entries = sheet.nodes.filter((n) => n.type !== 'comment');
  assert.ok(entries.some((n) => n.name === 'import' && /^['"]tailwindcss['"]/.test(n.params)));
  for (const n of entries)
    assert.ok(n.type === 'atrule' && ['theme', 'custom-variant', 'import'].includes(n.name));
  sheet.walkAtRules('apply', () => assert.fail('Keep utility classes in the components'));
});
