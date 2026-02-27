import { Component, signal } from '@angular/core';

import { routes } from './app.routes';
import { MainComponent } from "./features/pages/main.component";

@Component({
  selector: 'app-root',
  imports: [MainComponent],
  template: `
    <app-main></app-main>
  `
})
export class App {
  
}
