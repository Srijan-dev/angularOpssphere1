import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',

  // RouterOutlet is a standalone directive,
  // so we import it here.
  // Why is RouterOutlet in the imports array?
  // Because RouterOutlet is a standalone directive. Standalone components explicitly declare the directives, pipes, and components they use through the imports array instead of relying on an NgModule.
  imports: [RouterOutlet],

  templateUrl: './app.html',
  styleUrl: './app.scss',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}