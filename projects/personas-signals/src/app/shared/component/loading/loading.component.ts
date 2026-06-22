import { Component, inject } from '@angular/core';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [],
  template: `
    @if (loading()) {
      <div class="loading-backdrop">
        <div class="spinner-border text-light"></div>
      </div>
    }
  `,
})
export class LoadingComponent {
  readonly loading = inject(LoadingService).loading;
}
