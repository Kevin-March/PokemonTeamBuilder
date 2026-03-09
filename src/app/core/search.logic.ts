import { Observable } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { PokemonSearchResult } from '../models/pokemon.models';

export interface SearchApi {
  search(query: string, page: number): Observable<PokemonSearchResult>;
}

// TODO (candidate): implement debounceTime(300), distinctUntilChanged, and switchMap
// so that it cancels in-flight requests when query changes quickly.
export function createSearchStream(query$: Observable<string>, api: SearchApi): Observable<PokemonSearchResult> {
  // intentionally wrong -> tests will fail (no debounce, no cancellation)
  return query$.pipe(
    mergeMap(q => api.search((q ?? '').trim(), 1))
  );
}
