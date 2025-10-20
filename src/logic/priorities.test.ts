import { describe, it, expect } from 'vitest';
import { computePriorities } from './priorities';
import type { Answers } from './priorities';

const allTrue: Answers = {
  identite: true,
  cible: true,
  reseaux: true,
  gmb: true,
  contenu: true,
  preuves: true,
  ads: true,
  collecte: true,
};

describe('computePriorities', () => {
  it('returns accelerate when all true', () => {
    const res = computePriorities(allTrue);
    expect(res.length).toBe(1);
    expect(res[0].id).toBe('accelerer');
  });

  it('returns max 3 priorities', () => {
    const a: Answers = { ...allTrue, identite: false, cible: false, reseaux: false, gmb: false };
    const res = computePriorities(a);
    expect(res.length).toBe(3);
  });

  it('respects order of importance', () => {
    const a: Answers = { ...allTrue, collecte: false, ads: false, cible: false };
    const res = computePriorities(a);
    expect(res.map((p) => p.id)).toEqual([
      'definis-cible',
      'teste-ads',
      'collecte-contacts',
    ]);
  });
});
