import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { identity, sections, unresolved, invariantProblems, writingAnnotation, itemsFor } from '../src/content/eportfolio.ts';
import { pieces, pagePieces, allTags, tagAccent, monthYear, reflectionFor } from '../src/content/writing.ts';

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

test('every tag in use has an accent, so chips never fall back by accident', () => {
  for (const tag of allTags()) assert.ok(tag in tagAccent, `no accent for tag ${tag}`);
});

test('every section and the Writing page carry an annotation slot, and every home section lists pieces', () => {
  for (const s of sections) assert.ok(s.annotation, `${s.id} has no annotation slot`);
  assert.ok(writingAnnotation);
  for (const s of sections.filter((x) => x.id !== 'home')) assert.ok(itemsFor(s.id).length > 0, `${s.id} lists nothing`);
});

test('samples are visible in unresolved(), so ship-check fails while any exist', () => {
  const samples = pieces.filter((p) => p.sample);
  for (const s of samples) assert.ok(unresolved().some((u) => u.what.includes('SAMPLE') && u.where.includes(s.title)), `${s.slug} not listed`);
});

test('unresolved() counts exactly what the data declares', () => {
  const declared =
    (identity.name.assumed ? 1 : 0) +
    ('placeholder' in identity.bio ? 1 : 0) +
    sections.filter((s) => 'placeholder' in s.annotation).length +
    ('placeholder' in writingAnnotation ? 1 : 0) +
    pieces.reduce(
      (n, p) =>
        n +
        (p.sample ? 1 : 0) +
        (p.awaiting ? 1 : 0) +
        (p.assumed ? 1 : 0),
      0,
    );
  assert.equal(unresolved().length, declared);
});

test('month and year formatting needs no timezone', () => {
  assert.equal(monthYear('2026-11-13'), 'November 2026');
  assert.equal(monthYear('2026-01-01'), 'January 2026');
});

test('pagePieces excludes placeholder slots', () => {
  assert.ok(pagePieces().every((p) => !p.awaiting));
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
