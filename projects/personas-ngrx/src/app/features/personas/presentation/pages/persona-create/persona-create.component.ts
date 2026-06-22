import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PersonaFormComponent } from '../../components/persona-form/persona-form.component';
import { PersonaFacade } from '../../../application/facade/persona.facade';
import { Persona } from '../../../domain/models/persona.model';
import { CardComponent } from '../../../../../shared/component/card/card.component';
import { AsyncPipe } from '@angular/common';


@Component({
  standalone: true,
  selector: 'app-persona-create-ngrx',
  imports: [PersonaFormComponent, CardComponent, AsyncPipe],
  templateUrl: './persona-create.component.html',
})
export class PersonaCreateComponent {
  readonly facade = inject(PersonaFacade);
  private readonly router = inject(Router);
  guardar(persona: Persona): void {
    this.facade.crearPersona(persona);
  }
}
