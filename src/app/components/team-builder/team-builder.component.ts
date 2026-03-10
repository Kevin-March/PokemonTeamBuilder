import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TeamStore } from "../../core/team-store";

@Component({
  selector: "app-team-builder",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="team-card">
      <h4>Team (max 6)</h4>

      <div *ngIf="team.length === 0">No team yet</div>

      <ul class="team-list">
        <li *ngFor="let t of team" class="team-item">
          <div class="team-info">
            <img
              *ngIf="t.spriteUrl"
              [src]="t.spriteUrl"
              [alt]="t.name"
              width="48"
              height="48"
            />
            <span>{{ t.name }}</span>
          </div>

          <button (click)="remove(t.name)" class="remove-btn">Remove</button>
        </li>
      </ul>

      <button
        (click)="clear()"
        [disabled]="team.length === 0"
        class="clear-btn"
      >
        Clear
      </button>
    </div>
  `,
  styles: [
    `
      .team-card {
        border: 1px solid #ddd;
        padding: 12px;
        border-radius: 12px;
        background: #fff;
      }

      .team-list {
        list-style: none;
        padding: 0;
        margin: 12px 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .team-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 8px 10px;
        border: 1px solid #eee;
        border-radius: 10px;
        background: #fafafa;
      }

      .team-info {
        display: flex;
        align-items: center;
        gap: 10px;
        text-transform: capitalize;
      }

      .remove-btn,
      .clear-btn {
        border: none;
        border-radius: 8px;
        padding: 8px 10px;
        cursor: pointer;
      }

      .remove-btn {
        background: #ef5350;
        color: white;
      }

      .clear-btn {
        background: #424242;
        color: white;
      }

      .clear-btn:disabled {
        background: #bbb;
        cursor: not-allowed;
      }
    `,
  ],
})
export class TeamBuilderComponent {
  constructor(public store: TeamStore) {}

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
