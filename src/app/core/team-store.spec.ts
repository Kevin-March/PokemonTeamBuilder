import { describe, it, expect, beforeEach } from 'vitest';
import { TeamStore } from './team-store';

function resetLocalStorage() {
  const mem = new Map<string, string>();
  // @ts-ignore
  globalThis.localStorage = {
    getItem: (k: string) => (mem.has(k) ? mem.get(k)! : null),
    setItem: (k: string, v: string) => { mem.set(k, v); },
    removeItem: (k: string) => { mem.delete(k); },
    clear: () => { mem.clear(); }
  };
}

describe('TeamStore', () => {
  beforeEach(() => {
    resetLocalStorage();
  });

  it('should prevent duplicates (case-insensitive)', () => {
    const s = new TeamStore();
    s.add({ name: 'Pikachu' });
    s.add({ name: 'pikachu' });
    expect(s.team.length).toBe(1);
  });

  it('should enforce max 6', () => {
    const s = new TeamStore();
    for (let i = 0; i < 10; i++) {
      s.add({ name: `p${i}` });
    }
    expect(s.team.length).toBe(6);
  });

  it('should persist after add', () => {
    const s1 = new TeamStore();
    s1.add({ name: 'bulbasaur' });

    const s2 = new TeamStore();
    expect(s2.team.map(x => x.name)).toContain('bulbasaur');
  });
});
