import { Observable } from "rxjs";
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  map,
} from "rxjs/operators";
import { PokemonSearchResult } from "../models/pokemon.models";

export interface SearchApi {
  search(query: string, page: number): Observable<PokemonSearchResult>;
}

// TODO (candidate): implement debounceTime(300), distinctUntilChanged, and switchMap
// so that it cancels in-flight requests when query changes quickly.
export function createSearchStream(
  query$: Observable<string>,
  api: SearchApi
): Observable<PokemonSearchResult> {
  // intentionally wrong -> tests will fail (no debounce, no cancellation)
  return query$.pipe(
    map((q) => (q ?? "").trim()), // limpia el input
    distinctUntilChanged(), // evita búsquedas repetidas
    debounceTime(300), // espera a que el usuario deje de escribir
    switchMap((q) => api.search(q, 1)) // cancela requests anteriores
  );
}
