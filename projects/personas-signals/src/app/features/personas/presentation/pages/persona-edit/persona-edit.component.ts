import { Component, inject, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { PersonaFacade } from '../../../application/facade/persona.facade';

import { Persona } from '../../../domain/models/persona.model';

import { PersonaFormComponent } from '../../components/persona-form/persona-form.component';
import { CardComponent } from '../../../../../shared/component/card/card.component';

@Component({
  selector: 'app-persona-edit',
  standalone: true,
  imports: [PersonaFormComponent, CardComponent],
  templateUrl: './persona-edit.component.html',
})
export class PersonaEditComponent implements OnInit {
  private readonly facade = inject(PersonaFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly persona = this.facade.selectedPersona;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.facade.loadPersona(id).subscribe();
  }

  guardar(persona: Persona): void {
    this.facade.updatePersona(persona.id, persona).subscribe({
      next: () => {
        this.router.navigate(['..'], {
          relativeTo: this.route,
        });
      },
    });
  }
}
