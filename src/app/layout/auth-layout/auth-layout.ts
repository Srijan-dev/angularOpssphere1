import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',

  // This RouterOutlet will render
  // Login, Forgot Password, etc.
  imports: [RouterOutlet],

  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.scss',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLayout {}