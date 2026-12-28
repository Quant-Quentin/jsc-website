import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { aktuelleStufe, alterAm, heuteInDeutschland, rabatte, summe } from '../src/lib/preise.ts';

const { stufen, kategorien, geschwisterrabatt } = JSON.parse(readFileSync(new URL('../src/inhalte/preise.json', import.meta.url), 'utf8'));

test('Preisstufe wechselt nach dem Stichtag', () => {
  assert.equal(aktuelleStufe(stufen, '2026-10-31'), 0);
  assert.equal(aktuelleStufe(stufen, '2026-11-01'), 1);
  assert.equal(aktuelleStufe(stufen, '2026-11-30'), 1);
  assert.equal(aktuelleStufe(stufen, '2026-12-01'), 2);
});

test('Tag wird in deutscher Zeit bestimmt', () => {
  assert.equal(heuteInDeutschland(new Date('2026-10-31T23:30:00Z')), '2026-11-01');
});

test('Alter am ersten Konferenztag', () => {
  assert.equal(alterAm('2008-12-28', '2026-12-28'), 18);
  assert.equal(alterAm('2008-12-29', '2026-12-28'), 17);
});

test('Geschwisterrabatt: zweites Kind 20 €, drittes 50 €, andere ohne', () => {
  const p = (geschwisterkind: boolean) => ({ preis: 199.99, geschwisterkind });
  assert.deepEqual(rabatte([p(true), p(false), p(true), p(true), p(true)], geschwisterrabatt), [0, 0, 20, 50, 0]);
  assert.equal(summe([p(true), p(true), p(true)], geschwisterrabatt), 529.97);
});

test('Jede Kategorie hat einen Preis je Stufe', () => {
  for (const k of kategorien) assert.equal(k.preise.length, stufen.length, k.name);
});
