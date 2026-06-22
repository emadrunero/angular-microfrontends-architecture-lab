import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonaFacade } from '../../../application/facade/persona.facade';
import { PersonaTableComponent } from '../../dumb/persona-table/persona-table.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CardComponent } from '../../../../../shared/component/card/card.component';

@Component({
  selector: 'app-persona-list',
  standalone: true,
  imports: [CommonModule, PersonaTableComponent, CardComponent],
  templateUrl: './persona-list.component.html',
  styleUrl: './persona-list.component.scss',
})
export class PersonaListComponent implements OnInit {
  readonly facade = inject(PersonaFacade);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.facade.setPage(0);
  }

  nextPage(): void {
    this.facade.setPage(this.facade.currentPage() + 1);
  }
  previousPage(): void {
    this.facade.setPage(this.facade.currentPage() - 1);
  }

  editarPersona(id: number): void {
    this.router.navigate([id, 'editar'], {
      relativeTo: this.route,
    });
  }
  verPersona(id: number): void {
    this.router.navigate([id], {
      relativeTo: this.route,
    });
  }
  eliminarPersona(id: number): void {
    const confirmar = confirm('¿Desea eliminar la persona?');
    if (!confirmar) {
      return;
    }
    this.facade.deletePersona(id).subscribe();
  }
  crearPersona(): void {
    this.router.navigate(['nuevo'], {
      relativeTo: this.route,
    });
  }
}
