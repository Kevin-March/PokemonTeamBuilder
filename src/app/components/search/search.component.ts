import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { catchError, of, startWith } from 'rxjs';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonSearchResult } from '../../models/pokemon.models';
import { createSearchStream } from '../../core/search.logic';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div>
      <label>Search</label>
      <input [formControl]="query" placeholder="pikachu" style="width:100%; padding:8px; margin:8px 0;" />

      <div *ngIf="loading">Loading...</div>
      <div *ngIf="error" style="color:#b00;">{{error}}</div>

      <div *ngIf="!loading && !error && result?.items?.length === 0">No results</div>

      <ul *ngIf="result?.items?.length">
        <li *ngFor="let p of result!.items">
          <a [routerLink]="['/pokemon', p.name]">{{p.name}}</a>
        </li>
      </ul>
    </div>
  `
})
export class SearchComponent {
  query = new FormControl<string>('', { nonNullable: true });
  result: PokemonSearchResult | null = null;
  loading = false;
  error: string | null = null;

  constructor(private api: PokemonService) {
    const stream$ = createSearchStream(this.query.valueChanges.pipe(startWith(this.query.value)), this.api);

    stream$.pipe(
      catchError(() => {
        this.error = 'Failed to load results';
        return of({ query: '', page: 1, pageSize: 20, totalApprox: 0, items: [] } as PokemonSearchResult);
      })
    ).subscribe(res => {
      this.result = res;
      this.loading = false;
    });
  }
}
