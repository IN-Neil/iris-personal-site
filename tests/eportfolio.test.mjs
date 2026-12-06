import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { identity, sections, unresolved, invariantProblems } from '../src/content/eportfolio.ts';

const pub = (href) => path.join(import.meta.dirname, '..', 'public', href);

test('portfolio structure has no duplicate ids and no item without a file or a reason', () => {
  assert.deepEqual(invariantProblems(), []);
});

test('every linked file exists in public/', () => {
  for (const section of sections) {
    for (const item of section.items) {
      for (const f of item.files ?? []) assert.ok(fs.existsSync(pub(f.href)), `${item.id}: ${f.href} is missing`);
    }
  }
});

test('the requirement-4 sections each carry an annotation slot', () => {
  for (const section of sections) assert.ok(section.annotation, `${section.id} has no annotation slot`);
});

test('unresolved() lists exactly the things the data declares as unconfirmed', () => {
  const list = unresolved();
  const declared =
    (identity.name.assumed ? 1 : 0) +
    ('placeholder' in identity.photo ? 1 : 0) +
    ('placeholder' in identity.bio ? 1 : 0) +
    sections.reduce(
      (n, s) =>
        n +
        ('placeholder' in s.annotation ? 1 : 0) +
        s.items.reduce((m, i) => m + (i.files ? 0 : 1) + (i.assumed ? 1 : 0), 0),
      0,
    );
  assert.equal(list.length, declared);
});
