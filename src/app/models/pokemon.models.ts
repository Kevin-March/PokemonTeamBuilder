export interface PokemonSummary {
  name: string;
  url: string;
}

export interface PokemonSearchResult {
  query: string;
  page: number;
  pageSize: number;
  totalApprox: number;
  items: PokemonSummary[];
}

export interface PokemonDetails {
  id: number;
  name: string;
  types: string[];
  abilities: string[];
  spriteUrl?: string | null;
}
