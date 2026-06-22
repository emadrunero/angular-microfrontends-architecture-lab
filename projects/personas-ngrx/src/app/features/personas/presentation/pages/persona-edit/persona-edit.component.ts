import { Component, inject, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { PersonaFacade } from '../../../application/facade/persona.facade';

import { Persona } from '../../../domain/models/persona.model';

import { PersonaFormComponent } from '../../components/persona-form/persona-form.component';
import { CardComponent } from '../../../../../shared/component/card/card.component';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-persona-edit-ngrx',
  standalone: true,
  imports: [PersonaFormComponent, CardComponent, AsyncPipe],
  templateUrl: './persona-edit.component.html',
})
export class PersonaEditComponent implements OnInit {
  readonly facade = inject(PersonaFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly persona$ = this.facade.selectedPersona$;
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.facade.loadPersonaById(id);
  }

  guardar(persona: Persona): void {
    this.facade.actualizarPersona(persona);
  }
}
