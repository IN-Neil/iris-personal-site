import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { identity, sections, unresolved, invariantProblems, itemsFor } from '../src/content/eportfolio.ts';
import { pieces, pagePieces, courseAccent, monthYear, reflectionFor } from '../src/content/writing.ts';

const root = path.join(import.meta.dirname, '..');
const pub = (href) => path.join(root, 'public', href);

test('structure: unique slugs and sections, valid dates, exactly one featured, every piece has something to open', () => {
  assert.deepEqual(invariantProblems(), []);
});

test('every linked file exists in public/', () => {
  for (const piece of pieces) {
    for (const f of piece.files ?? []) assert.ok(fs.existsSync(pub(f.href)), `${piece.slug}: ${f.href} is missing`);
  }
});

test('every piece with text has its markdown file, and none is empty', () => {
  for (const piece of pieces.filter((p) => p.hasText)) {
    const file = path.join(root, 'src', 'content', 'writing', `${piece.slug}.md`);
    assert.ok(fs.existsSync(file), `${piece.slug}.md is missing`);
    assert.ok(fs.readFileSync(file, 'utf8').trim().length > 50, `${piece.slug}.md is empty`);
  }
});

test('Iris never publishes the Pudu material (instruction from Iris)', () => {
  for (const piece of pieces) assert.doesNotMatch(JSON.stringify(piece), /pudu/i);
  const dir = path.join(root, 'src', 'content', 'writing');
  for (const f of fs.readdirSync(dir)) assert.doesNotMatch(fs.readFileSync(path.join(dir, f), 'utf8'), /pudu/i, f);
});

test('every course in use has an accent', () => {
  for (const p of pieces) assert.ok(p.course in courseAccent, `no accent for ${p.course}`);
});

test('every home section carries an annotation slot and lists pieces', () => {
  for (const s of sections) assert.ok(s.annotation, `${s.id} has no annotation slot`);
  for (const s of sections.filter((x) => x.id !== 'home')) assert.ok(itemsFor(s.id).length > 0, `${s.id} lists nothing`);
});

test('unresolved() counts exactly what the data declares', () => {
  const declared =
    (identity.name.assumed ? 1 : 0) +
    ('placeholder' in identity.bio ? 1 : 0) +
    sections.filter((s) => 'placeholder' in s.annotation).length +
    pieces.reduce(
      (n, p) =>
        n +
        (p.assumed ? 1 : 0),
      0,
    );
  assert.equal(unresolved().length, declared);
});

test('month and year formatting needs no timezone', () => {
  assert.equal(monthYear('2026-11-13'), 'November 2026');
  assert.equal(monthYear('2026-01-01'), 'January 2026');
});

test('every piece gets a page', () => {
  assert.equal(pagePieces().length, pieces.length);
});

test('no photo of Iris on the site (her decision): no photo field, no photo files', () => {
  assert.equal('photo' in identity, false);
  const files = fs.readdirSync(pub('eportfolio'), { recursive: true }).map(String);
  assert.equal(files.some((f) => /photo|headshot|portrait/i.test(f)), false);
});

test('per-piece reflections are optional and never block shipping', () => {
  for (const p of pieces) assert.ok(reflectionFor(p.slug) === undefined || typeof reflectionFor(p.slug).text === 'string');
  assert.ok(!unresolved().some((u) => /reflection\b/i.test(u.where) && u.where.includes('·') && u.where.includes('reflection')));
});
