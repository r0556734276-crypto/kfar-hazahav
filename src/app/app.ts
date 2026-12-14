import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DevTestComponent } from './features/dev-test/dev-test.component';

@Component({
  imports: [RouterOutlet, DevTestComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('client');
}
