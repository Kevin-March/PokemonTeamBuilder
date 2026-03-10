import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { debounceTime, distinctUntilChanged, startWith } from "rxjs";
import { PokemonService } from "../../services/pokemon.service";
import { PokemonSearchResult } from "../../models/pokemon.models";

@Component({
  selector: "app-search",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="pokemon-list-page">
      <div class="main-content">
        <div class="left-panel">
          <div class="header-box">
            <h1 class="title">Pokédex</h1>
          </div>

          <div class="controls-box">
            <label class="hint">Search Pokémon</label>
            <input
              class="search-input"
              [formControl]="query"
              placeholder="pikachu"
            />

            <label class="hint mt-2" for="pageSize">List size</label>
            <select
              id="pageSize"
              class="size-select"
              [value]="pageSize"
              (change)="onPageSizeChange($any($event.target).value)"
            >
              <option *ngFor="let size of pageSizeOptions" [value]="size">
                {{ size }}
              </option>
            </select>

            <div class="page-indicator mt-2">
              <span>Page {{ page }}</span>
              <span *ngIf="result">· {{ result.totalApprox }} total</span>
            </div>
          </div>
        </div>

        <div class="right-panel">
          <div class="list-container">
            <div *ngIf="loading" class="loading">Loading...</div>
            <div *ngIf="error" class="error">{{ error }}</div>

            <div
              *ngIf="!loading && !error && result?.items?.length === 0"
              class="empty"
            >
              No results
            </div>

            <ul *ngIf="result?.items?.length" class="pokemon-names">
              <li *ngFor="let p of result!.items; let i = index">
                <a class="pokemon-link" [routerLink]="['/pokemon', p.name]">
                  <span class="dex-num">
                    #{{ (page - 1) * pageSize + i + 1 }}
                  </span>
                  <span class="name">{{ p.name }}</span>
                </a>
              </li>
            </ul>
          </div>

          <div class="pagination-controls">
            <button
              class="nav-arrow"
              (click)="prevPage()"
              [disabled]="!canGoPrev"
              aria-label="Previous page"
            >
              <span class="arrow left"></span>
            </button>

            <div class="page-badge">Page {{ page }}</div>

            <button
              class="nav-arrow"
              (click)="nextPage()"
              [disabled]="!canGoNext"
              aria-label="Next page"
            >
              <span class="arrow right"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100dvh;
        font-family: "Courier New", Courier, monospace;
      }

      .pokemon-list-page {
        min-height: 100dvh;
        background: repeating-linear-gradient(
          0deg,
          #4caf50,
          #4caf50 4px,
          #81c784 4px,
          #81c784 8px
        );
        padding: 16px;
        display: flex;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
      }

      .main-content {
        display: flex;
        gap: 24px;
        width: 100%;
        max-width: 950px;
        min-height: 80vh;
        align-items: stretch;
      }

      .left-panel {
        flex: 0 0 260px;
        display: flex;
        flex-direction: column;
      }

      .header-box {
        background: white;
        border-radius: 16px;
        padding: 10px 16px;
        margin-bottom: 24px;
        box-shadow: 2px 2px 0px rgba(0, 0, 0, 0.5);
        border: 4px solid #607d8b;
      }

      .title {
        margin: 0;
        font-size: 1.7rem;
        color: #000;
        font-weight: bold;
        text-align: center;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .controls-box {
        background: rgba(0, 0, 0, 0.2);
        border: 4px solid #607d8b;
        border-radius: 12px;
        padding: 16px;
        box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.4);
      }

      .hint {
        display: block;
        font-size: 1rem;
        color: #fff;
        font-weight: bold;
        text-shadow: 1px 1px 0 #000;
        margin-bottom: 6px;
        text-transform: uppercase;
      }

      .mt-2 {
        margin-top: 16px;
      }

      .search-input,
      .size-select {
        width: 100%;
        padding: 10px;
        font-size: 1rem;
        font-family: inherit;
        border: 4px solid #607d8b;
        border-radius: 4px;
        background: #f5f5f5;
        outline: none;
        box-sizing: border-box;
      }

      .search-input:focus,
      .size-select:focus {
        border-color: #000;
      }

      .page-indicator {
        color: #fff;
        font-weight: bold;
        text-shadow: 1px 1px 0 #000;
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 0.95rem;
      }

      .right-panel {
        flex: 1;
        background: #cddc39;
        border: 4px solid #607d8b;
        border-radius: 8px;
        box-shadow: inset 4px 4px 0 rgba(255, 255, 255, 0.5),
          inset -4px -4px 0 rgba(0, 0, 0, 0.2), 4px 4px 0 rgba(0, 0, 0, 0.5);
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .list-container {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        min-height: 0;
      }

      .list-container::-webkit-scrollbar {
        width: 12px;
      }

      .list-container::-webkit-scrollbar-track {
        background: #cddc39;
        border-left: 2px solid #9e9d24;
      }

      .list-container::-webkit-scrollbar-thumb {
        background: #000;
      }

      .pokemon-names {
        list-style: none;
        margin: 0;
        padding: 0;
      }

      .pokemon-names li {
        border-bottom: 2px dashed #9e9d24;
      }

      .pokemon-link {
        display: flex;
        gap: 16px;
        padding: 10px 8px;
        font-size: 1.15rem;
        font-weight: bold;
        text-decoration: none;
        color: inherit;
      }

      .pokemon-link:hover {
        background: rgba(255, 255, 255, 0.4);
      }

      .dex-num {
        color: #000;
        min-width: 64px;
      }

      .name {
        text-transform: uppercase;
        color: #000;
      }

      .loading,
      .empty,
      .error {
        font-size: 1.3rem;
        font-weight: bold;
        text-align: center;
        margin-top: 2rem;
      }

      .error {
        color: #b00020;
        text-shadow: 1px 1px 0 #fff;
      }

      .pagination-controls {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 24px;
        padding: 12px;
        background: #cddc39;
        border-top: 4px solid #607d8b;
        border-bottom-left-radius: 4px;
        border-bottom-right-radius: 4px;
      }

      .page-badge {
        min-width: 110px;
        text-align: center;
        background: #fff;
        border: 3px solid #607d8b;
        border-radius: 14px;
        padding: 8px 12px;
        font-weight: bold;
        box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.35);
      }

      .nav-arrow {
        background: #000;
        border: none;
        border-radius: 50%;
        width: 46px;
        height: 46px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        box-shadow: 2px 2px 0 rgba(255, 255, 255, 0.5);
        transition: transform 0.1s;
      }

      .nav-arrow:active {
        transform: translateY(2px);
      }

      .nav-arrow:disabled {
        background: #666;
        cursor: not-allowed;
        box-shadow: none;
      }

      .arrow {
        width: 0;
        height: 0;
      }

      .arrow.left {
        border-top: 10px solid transparent;
        border-bottom: 10px solid transparent;
        border-right: 14px solid #ff1744;
        margin-left: -2px;
      }

      .arrow.right {
        border-top: 10px solid transparent;
        border-bottom: 10px solid transparent;
        border-left: 14px solid #ff1744;
        margin-left: 2px;
      }

      @media (max-width: 800px) {
        .main-content {
          flex-direction: column;
          max-width: 620px;
        }

        .left-panel {
          flex: unset;
        }

        .right-panel {
          min-height: 420px;
        }
      }
    `,
  ],
})
export class SearchComponent {
  query = new FormControl<string>("", { nonNullable: true });
  result: PokemonSearchResult | null = null;
  loading = false;
  error: string | null = null;

  page = 1;
  pageSize = 20;
  pageSizeOptions = [20, 50, 100];

  constructor(private api: PokemonService) {
    this.query.valueChanges
      .pipe(
        startWith(this.query.value),
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(() => {
        this.page = 1;
        this.loadPokemons();
      });
  }

  loadPokemons(): void {
    this.loading = true;
    this.error = null;

    this.api.search(this.query.value, this.page, this.pageSize).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load results";
        this.result = {
          query: "",
          page: 1,
          pageSize: this.pageSize,
          totalApprox: 0,
          items: [],
        };
        this.loading = false;
      },
    });
  }

  onPageSizeChange(size: string): void {
    this.pageSize = Number(size);
    this.page = 1;
    this.loadPokemons();
  }

  nextPage(): void {
    if (!this.canGoNext) return;
    this.page++;
    this.loadPokemons();
  }

  prevPage(): void {
    if (!this.canGoPrev) return;
    this.page--;
    this.loadPokemons();
  }

  get canGoPrev(): boolean {
    return this.page > 1;
  }

  get canGoNext(): boolean {
    return !!this.result && this.page * this.pageSize < this.result.totalApprox;
  }
}
