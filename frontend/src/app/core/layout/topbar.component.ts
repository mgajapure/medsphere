import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'ms-topbar',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="bg-white shadow h-16 flex items-center justify-between px-6">
      <h1 class="text-lg font-semibold text-gray-800">MedSphere</h1>
      <button (click)="auth.logout()" class="text-sm text-gray-600 hover:text-gray-900">
        Logout
      </button>
    </header>
  `,
})
export class TopbarComponent {
  protected readonly auth = inject(AuthService);
}
