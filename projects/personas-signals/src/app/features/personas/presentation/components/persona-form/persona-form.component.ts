import { Component, input, output, effect, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Persona } from '../../../domain/models/persona.model';
import { OnlyNumbersDirective } from '../../../../../shared/directives/only-numbers.directive';
import { UppercaseDirective } from '../../../../../shared/directives/uppercase.directive';
import { InputComponent } from '../../../../../shared/component/atoms/input/input.component';

@Component({
  selector: 'app-persona-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputComponent],
  templateUrl: './persona-form.component.html',
})
export class PersonaFormComponent {
  private readonly fb = inject(FormBuilder);
  readonly persona = input<Persona | null>(null);
  readonly guardar = output<Persona>();
  readonly form = this.fb.nonNullable.group({
    identificacion: ['', Validators.required],
    nombres: ['', Validators.required],
    apellidos: ['', Validators.required],
    fechaNacimiento: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', Validators.required],
    estado: [true],
    edad: [0, [Validators.required, Validators.min(1)]],
  });

  constructor() {
    effect(() => {
      const persona = this.persona();
      if (!persona) {
        return;
      }
      this.form.patchValue(persona);
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const persona: Persona = {
      ...(this.persona() ?? {}),
      ...this.form.getRawValue(),
    } as Persona;

    this.guardar.emit(persona);
  }
}
