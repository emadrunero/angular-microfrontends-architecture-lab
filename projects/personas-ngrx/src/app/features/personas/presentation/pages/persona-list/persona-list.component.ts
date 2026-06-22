import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { PersonaTableComponent } from '../../dumb/persona-table/persona-table.component';
import { CardComponent } from '../../../../../shared/component/card/card.component';

import { PersonaFacade } from '../../../application/facade/persona.facade';

@Component({
  selector: 'app-persona-list-ngrx',
  standalone: true,
  imports: [CommonModule, PersonaTableComponent, CardComponent],
  templateUrl: './persona-list.component.html',
  styleUrl: './persona-list.component.scss',
})
export class PersonaListComponent implements OnInit {
  readonly facade = inject(PersonaFacade);

  private readonly router = inject(Router);

  ngOnInit(): void {
    this.facade.loadPersonas(0, 10);
  }

  async nextPage(): Promise<void> {
    const currentPage = await this.facade.getCurrentPage();
    const totalPages = await this.facade.getTotalPages();
    if (currentPage < totalPages - 1) {
      this.facade.setPage(currentPage + 1);
    }
  }

  async previousPage(): Promise<void> {
    const currentPage = await this.facade.getCurrentPage();
    const totalPages = await this.facade.getTotalPages();
    if (currentPage > 0) {
      this.facade.setPage(currentPage - 1);
    }
  }

  editarPersona(id: number): void {
    this.router.navigate(['/personas', id, 'editar']);
  }

  verPersona(id: number): void {
    this.router.navigate(['/personas', id]);
  }

  eliminarPersona(id: number): void {
    const confirmar = confirm('¿Desea eliminar la persona?');

    if (!confirmar) {
      return;
    }


  }

  crearPersona(): void {
    this.router.navigate(['/personas/nuevo']);
  }
}
