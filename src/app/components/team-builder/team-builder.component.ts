import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeamStore } from '../../core/team-store';

@Component({
  selector: 'app-team-builder',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="border:1px solid #ddd; padding:12px; border-radius:8px;">
      <h4>Team (max 6)</h4>

      <div *ngIf="team.length === 0">No team yet</div>

      <ul>
        <li *ngFor="let t of team">
          {{t.name}}
          <button (click)="remove(t.name)" style="margin-left:8px;">Remove</button>
        </li>
      </ul>

      <button (click)="clear()" [disabled]="team.length===0">Clear</button>
    </div>
  `
})
export class TeamBuilderComponent {
  store = new TeamStore();

  get team() {
    return this.store.team;
  }

  remove(name: string) {
    this.store.removeByName(name);
  }

  clear() {
    this.store.clear();
  }
}
