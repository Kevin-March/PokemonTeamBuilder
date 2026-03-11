import { Injectable } from "@angular/core";
export type TeamItem = { name: string; id?: number; spriteUrl?: string | null };
@Injectable({ providedIn: "root" })
export class TeamStore {
  private readonly key = "pokemonTeam";
  private _team: TeamItem[] = [];

  constructor() {
    this._team = this.load();
  }

  get team(): TeamItem[] {
    return [...this._team];
  }
  get isFull(): boolean {
    return this._team.length >= 6;
  }
  has(name: string): boolean {
    const normalized = name.trim().toLowerCase();
    return this._team.some((t) => t.name.trim().toLowerCase() === normalized);
  }

  // TODO (candidate): enforce max=6, prevent duplicates (case-insensitive), persist after change.
  add(item: TeamItem): void {
    // Normalizamos para evitar key sensitive cases
    const normalized = item.name.trim().toLowerCase();

    // prevenir duplicados
    const exists = this._team.some(
      (t) => t.name.trim().toLowerCase() === normalized
    );
    //prevenir que tenga ar en su nombre
    if (normalized.includes("ar")) {
      alert("pokemon with ar in name");
      return;
    }

    if (exists) {
      return;
    }

    // máximo 6 pokemon
    if (this._team.length >= 6) {
      return;
    }

    // agregar
    this._team.push(item);

    // persistir
    this.save();
  }

  removeByName(name: string): void {
    const n = name.trim().toLowerCase();
    this._team = this._team.filter((t) => t.name.trim().toLowerCase() !== n);
    this.save();
  }

  clear(): void {
    this._team = [];
    this.save();
  }

  private save(): void {
    localStorage.setItem(this.key, JSON.stringify(this._team));
  }

  private load(): TeamItem[] {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}
