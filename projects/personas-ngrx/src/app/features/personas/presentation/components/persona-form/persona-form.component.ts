import { Component, input, output, effect, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Persona } from '../../../domain/models/persona.model';
import { InputComponent } from '../../../../../shared/component/atoms/input/input.component';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-persona-form-ngrx',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputComponent, RouterLink],
  templateUrl: './persona-form.component.html',
})
export class PersonaFormComponent {
  private readonly fb = inject(FormBuilder);
  readonly persona = input<Persona | null>(null);
  readonly guardar = output<Persona>();
  readonly validationErrors = input<Record<string, string> | null>(null);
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

    effect(() => {
      const errors = this.validationErrors();

      if (!errors) return;

      Object.entries(errors).forEach(([field, message]) => {
        const control = this.form.get(field);

        if (!control) return;

        control.setErrors({
          ...(control.errors ?? {}),
          backend: message,
        });

        control.markAsTouched();
      });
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
