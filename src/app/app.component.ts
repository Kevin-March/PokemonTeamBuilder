import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { TeamBuilderComponent } from "./components/team-builder/team-builder.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, TeamBuilderComponent],
  template: `
    <div class="app-layout">
      <div class="logo-container">
        <h1 class="logo-text">POKÉMON</h1>
        <h2 class="logo-subtext">Team Builder</h2>
      </div>

      <div class="content">
        <div class="router-area">
          <router-outlet></router-outlet>
        </div>

        <div class="team-panel">
          <app-team-builder></app-team-builder>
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

      .app-layout {
        padding: 16px;
      }

      .content {
        display: flex;
        gap: 24px;
        align-items: flex-start;
      }

      .router-area {
        flex: 1;
      }

      .team-panel {
        width: 320px;
      }

      .logo-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-bottom: 24px;
      }

      .logo-text {
        font-family: impact, sans-serif;
        font-size: clamp(3rem, 10vw, 5rem);
        font-weight: 900;
        color: #ffeb3b;
        margin: 0;
        text-align: center;
        letter-spacing: 2px;
        text-shadow: 3px 3px 0 #1565c0, -1px -1px 0 #1565c0, 1px -1px 0 #1565c0,
          -1px 1px 0 #1565c0, 1px 1px 0 #1565c0, 4px 4px 0 #0d47a1,
          0px 5px 0 #0d47a1;
        transform: rotate(-2deg);
      }

      .logo-subtext {
        font-family: impact, sans-serif;
        font-size: clamp(1.5rem, 5vw, 2.5rem);
        font-weight: 900;
        color: #fff;
        margin: -10px 0 0 0;
        letter-spacing: 2px;
        text-shadow: 2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000,
          -1px 1px 0 #000, 1px 1px 0 #000;
      }
    `,
  ],
})
export class AppComponent {}
