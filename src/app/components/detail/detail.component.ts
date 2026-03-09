import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonDetails } from '../../models/pokemon.models';
import { TeamStore } from '../../core/team-store';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="loading">Loading...</div>
    <div *ngIf="error" style="color:#b00;">{{error}}</div>

    <div *ngIf="pokemon && !loading">
      <h3>{{pokemon.name}} (#{{pokemon.id}})</h3>
      <img *ngIf="pokemon.spriteUrl" [src]="pokemon.spriteUrl" width="96" height="96" />
      <div><b>Types:</b> {{pokemon.types.join(', ')}}</div>
      <div><b>Abilities:</b> {{pokemon.abilities.join(', ')}}</div>
      <button (click)="addToTeam()" style="margin-top:8px;">Add to team</button>
    </div>
  `
})
export class DetailComponent {
  pokemon: PokemonDetails | null = null;
  loading = true;
  error: string | null = null;

  private team = new TeamStore();

  constructor(private route: ActivatedRoute, private api: PokemonService) {
    const name = this.route.snapshot.paramMap.get('name') ?? '';
    this.api.details(name).subscribe({
      next: p => { this.pokemon = p; this.loading = false; },
      error: () => { this.error = 'Failed to load details'; this.loading = false; }
    });
  }

  addToTeam() {
    if (!this.pokemon) return;
    this.team.add({ name: this.pokemon.name, id: this.pokemon.id, spriteUrl: this.pokemon.spriteUrl });
    alert('Added (check TeamBuilder).');
  }
}
