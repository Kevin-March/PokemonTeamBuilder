import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { PokemonDetails, PokemonSearchResult, PokemonSummary } from '../models/pokemon.models';

type PokeApiListResponse = {
  count: number;
  results: { name: string; url: string }[];
};

type PokeApiDetailResponse = {
  id: number;
  name: string;
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  sprites: { front_default?: string | null };
};

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2/pokemon';
  private readonly pageSize = 20;

  constructor(private http: HttpClient) {}

  search(query: string, page: number): Observable<PokemonSearchResult> {
    const currentPage = Math.max(page || 1, 1);
    const offset = (currentPage - 1) * this.pageSize;
    const q = (query ?? '').trim().toLowerCase();

    return this.http
      .get<PokeApiListResponse>(`${this.baseUrl}?limit=${this.pageSize}&offset=${offset}`)
      .pipe(
        map((response) => {
          const items: PokemonSummary[] = response.results.filter((x) =>
            !q || x.name.toLowerCase().includes(q)
          );

          return {
            query,
            page: currentPage,
            pageSize: this.pageSize,
            totalApprox: response.count,
            items
          };
        })
      );
  }

  details(nameOrId: string): Observable<PokemonDetails> {
    const key = encodeURIComponent((nameOrId ?? '').trim().toLowerCase());

    return this.http.get<PokeApiDetailResponse>(`${this.baseUrl}/${key}`).pipe(
      map((response) => ({
        id: response.id,
        name: response.name,
        types: response.types.map((x) => x.type.name),
        abilities: response.abilities.map((x) => x.ability.name),
        spriteUrl: response.sprites?.front_default ?? null
      }))
    );
  }
}
