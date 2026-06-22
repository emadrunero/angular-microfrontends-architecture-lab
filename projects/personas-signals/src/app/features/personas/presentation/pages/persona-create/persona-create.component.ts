import { Component, inject } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { PersonaFormComponent } from '../../components/persona-form/persona-form.component';
import { PersonaFacade } from '../../../application/facade/persona.facade';
import { Persona } from '../../../domain/models/persona.model';
import { CardComponent } from '../../../../../shared/component/card/card.component';
import { UppercaseDirective } from '../../../../../shared/directives/uppercase.directive';

@Component({
  standalone: true,
  selector: 'app-persona-create',
  imports: [PersonaFormComponent, CardComponent],
  templateUrl: './persona-create.component.html',
})
export class PersonaCreateComponent {
  private readonly facade = inject(PersonaFacade);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  guardar(persona: Persona): void {
    this.facade.createPersona(persona).subscribe({
      next: () => {
        this.router.navigate(['..'], {
          relativeTo: this.route,
        });
      },
    });
  }
}
