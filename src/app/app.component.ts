import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TeamBuilderComponent } from './components/team-builder/team-builder.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TeamBuilderComponent],
  template: `
    <div style="padding:16px; font-family: system-ui;">
      <h2>Pokemon Team Builder</h2>
      <div style="display:flex; gap:24px; align-items:flex-start;">
        <div style="flex:1;">
          <router-outlet></router-outlet>
        </div>
        <div style="width:320px;">
          <app-team-builder></app-team-builder>
        </div>
      </div>
    </div>
  `
})
export class AppComponent {}
