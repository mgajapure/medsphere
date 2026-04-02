import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'ms-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="w-64 h-full" style="background-color: var(--color-sidebar-bg);">
      <div class="p-4 text-white font-bold text-xl">MedSphere</div>
      <nav class="mt-4">
        <!-- Navigation items will be added here -->
      </nav>
    </aside>
  `,
})
export class SidebarComponent {}
