import { describe, it, expect } from 'vitest';
import { Subject, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { createSearchStream, SearchApi } from './search.logic';
import type { PokemonSearchResult } from '../models/pokemon.models';

function mkResult(q: string): PokemonSearchResult {
  return { query: q, page: 1, pageSize: 20, totalApprox: 0, items: [] };
}

describe('createSearchStream', () => {
  it('should debounce and cancel in-flight requests (switchMap)', async () => {
    const calls: string[] = [];

    const api: SearchApi = {
      search: (q: string) => {
        calls.push(q);
        return of(mkResult(q)).pipe(delay(300));
      }
    };

    const q$ = new Subject<string>();
    const out: PokemonSearchResult[] = [];

    createSearchStream(q$, api).subscribe(v => out.push(v));

    q$.next('p');
    q$.next('pi');
    q$.next('pik');

    await new Promise(r => setTimeout(r, 750));

    expect(out.length).toBe(1);
    expect(out[0].query).toBe('pik');
    expect(calls[calls.length - 1]).toBe('pik');
  });

  it('should not call API again if query is unchanged (distinctUntilChanged)', async () => {
    const calls: string[] = [];
    const api: SearchApi = {
      search: (q: string) => {
        calls.push(q);
        return of(mkResult(q));
      }
    };

    const q$ = new Subject<string>();
    createSearchStream(q$, api).subscribe();

    q$.next('pikachu');
    q$.next('pikachu');

    await new Promise(r => setTimeout(r, 400));

    expect(calls.filter(c => c === 'pikachu').length).toBe(1);
  });
});
