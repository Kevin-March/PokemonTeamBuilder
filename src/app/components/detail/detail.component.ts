import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute } from "@angular/router";
import { PokemonService } from "../../services/pokemon.service";
import { PokemonDetails } from "../../models/pokemon.models";
import { TeamStore } from "../../core/team-store";
import { Location } from "@angular/common";

@Component({
  selector: "app-detail",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="loading">Loading...</div>
    <div *ngIf="error" style="color:#b00;">{{ error }}</div>

    <div *ngIf="pokemon && !loading" class="detail-card">
      <button class="back-btn" (click)="goBack()">← Go back</button>
      <h3>{{ pokemon.name }} (#{{ pokemon.id }})</h3>

      <img
        *ngIf="pokemon.spriteUrl"
        [src]="pokemon.spriteUrl"
        [alt]="pokemon.name"
        width="96"
        height="96"
      />

      <div><b>Types:</b> {{ pokemon.types.join(", ") }}</div>
      <div><b>Abilities:</b> {{ pokemon.abilities.join(", ") }}</div>

      <button (click)="addToTeam()" [disabled]="isAddDisabled" class="add-btn">
        {{ addButtonLabel }}
      </button>
    </div>

    <div *ngIf="showCatchModal" class="modal-backdrop">
      <div class="modal-card">
        <div *ngIf="!showAddedState" class="capture-stage">
          <div class="pokeball"></div>
          <p>Capturing {{ pokemon?.name }}...</p>
        </div>

        <div *ngIf="showAddedState" class="capture-stage">
          <img
            *ngIf="pokemon?.spriteUrl"
            [src]="pokemon?.spriteUrl!"
            [alt]="pokemon?.name"
            width="96"
            height="96"
          />
          <h4>{{ pokemon?.name }} was added to your team!</h4>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .detail-card {
        border: 1px solid #ddd;
        border-radius: 12px;
        padding: 16px;
        max-width: 420px;
        background: #fff;
      }

      .add-btn {
        margin-top: 12px;
        padding: 10px 14px;
        border: none;
        border-radius: 8px;
        background: #e53935;
        color: white;
        cursor: pointer;
        font-weight: 600;
      }

      .add-btn:disabled {
        background: #bbb;
        cursor: not-allowed;
      }

      .modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999;
      }

      .modal-card {
        width: 320px;
        min-height: 220px;
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
      }

      .capture-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      }

      .pokeball {
        width: 84px;
        height: 84px;
        border-radius: 50%;
        position: relative;
        background: linear-gradient(to bottom, #e53935 0 50%, #ffffff 50% 100%);
        border: 4px solid #222;
        animation: wobble 0.7s ease-in-out infinite;
      }

      .pokeball::before {
        content: "";
        position: absolute;
        top: 50%;
        left: 0;
        width: 100%;
        height: 4px;
        background: #222;
        transform: translateY(-50%);
      }

      .pokeball::after {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 22px;
        height: 22px;
        background: #fff;
        border: 4px solid #222;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        box-sizing: border-box;
      }
      .back-btn {
        margin-bottom: 12px;
        padding: 8px 12px;
        border: 1px solid #ddd;
        border-radius: 8px;
        background: #fff;
        cursor: pointer;
        font-weight: 600;
      }

      @keyframes wobble {
        0% {
          transform: rotate(0deg) translateX(0);
        }
        20% {
          transform: rotate(-18deg) translateX(-6px);
        }
        40% {
          transform: rotate(18deg) translateX(6px);
        }
        60% {
          transform: rotate(-12deg) translateX(-4px);
        }
        80% {
          transform: rotate(12deg) translateX(4px);
        }
        100% {
          transform: rotate(0deg) translateX(0);
        }
      }
    `,
  ],
})
export class DetailComponent {
  pokemon: PokemonDetails | null = null;
  loading = true;
  error: string | null = null;

  showCatchModal = false;
  showAddedState = false;

  constructor(
    private route: ActivatedRoute,
    private api: PokemonService,
    private teamStore: TeamStore,
    private location: Location
  ) {
    const name = this.route.snapshot.paramMap.get("name") ?? "";
    this.api.details(name).subscribe({
      next: (p) => {
        this.pokemon = p;
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load details";
        this.loading = false;
      },
    });
  }

  get alreadyInTeam(): boolean {
    return !!this.pokemon && this.teamStore.has(this.pokemon.name);
  }

  get isTeamFull(): boolean {
    return this.teamStore.isFull;
  }

  get isAddDisabled(): boolean {
    return !this.pokemon || this.alreadyInTeam || this.isTeamFull;
  }

  get addButtonLabel(): string {
    if (this.alreadyInTeam) return "Already in team";
    if (this.isTeamFull) return "Team is full";
    return "Add to team";
  }
  goBack(): void {
    this.location.back();
  }

  addToTeam(): void {
    if (!this.pokemon || this.isAddDisabled) return;

    this.teamStore.add({
      name: this.pokemon.name,
      id: this.pokemon.id,
      spriteUrl: this.pokemon.spriteUrl,
    });

    this.showCatchModal = true;
    this.showAddedState = false;

    setTimeout(() => {
      this.showAddedState = true;
    }, 1400);

    setTimeout(() => {
      this.showCatchModal = false;
      this.showAddedState = false;
    }, 2500);
  }
}
