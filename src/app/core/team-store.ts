export type TeamItem = { name: string; id?: number; spriteUrl?: string | null };

export class TeamStore {
  private readonly key = 'pokemonTeam';
  private _team: TeamItem[] = [];

  constructor() {
    this._team = this.load();
  }

  get team(): TeamItem[] {
    return [...this._team];
  }

  // TODO (candidate): enforce max=6, prevent duplicates (case-insensitive), persist after change.
  add(item: TeamItem): void {
    // intentionally naive -> tests will fail
    this._team.push(item);
  }

  removeByName(name: string): void {
    const n = name.trim().toLowerCase();
    this._team = this._team.filter(t => t.name.trim().toLowerCase() !== n);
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
