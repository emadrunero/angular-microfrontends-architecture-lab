import { Component, EventEmitter, Output, inject } from '@angular/core';
import { Router } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { SessionService } from '../../core/services/storage/session.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  @Output() menuToggle = new EventEmitter<void>();

  private readonly session = inject(SessionService);
  private readonly router = inject(Router);

  toggleMenu(): void {
    this.menuToggle.emit();
  }

  logout(): void {
    this.session.logout();
    this.router.navigate(['/login']);
  }
}
