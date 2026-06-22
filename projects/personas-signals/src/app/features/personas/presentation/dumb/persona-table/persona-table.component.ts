import { Component, input, output } from '@angular/core';
import { Persona } from '../../../domain/models/persona.model';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-persona-table',
  imports:[MatIconModule,CommonModule],
  standalone: true,
  templateUrl: './persona-table.component.html',
})
export class PersonaTableComponent {
  readonly personas = input.required<Persona[]>();
  readonly currentPage = input<number>(0);
  readonly totalPages = input<number>(0);
  readonly totalElements = input<number>(0);
  readonly editar = output<number>();
  readonly siguiente = output<void>();
  readonly anterior = output<void>();
  readonly ver = output<number>();
  readonly eliminar = output<number>();
  editarPersona(id: number): void {
    this.editar.emit(id);
  }

  nextPage(): void {
    this.siguiente.emit();
  }

  previousPage(): void {
    this.anterior.emit();
  }

  verPersona(id: number): void {
    this.ver.emit(id);
  }

  eliminarPersona(id: number): void {
    this.eliminar.emit(id);
  }
}
