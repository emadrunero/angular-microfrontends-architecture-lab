import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { OnlyNumbersDirective } from '../../../directives/only-numbers.directive';
import { UppercaseDirective } from '../../../directives/uppercase.directive';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UppercaseDirective, OnlyNumbersDirective],
  templateUrl: './input.component.html',
})
export class InputComponent {
  readonly label = input.required<string>();

  readonly control = input.required<FormControl>();

  readonly type = input<string>('text');

  readonly placeholder = input<string>('');

  readonly required = input<boolean>(false);

  readonly uppercase = input<boolean>(false);

  readonly onlyNumbers = input<boolean>(false);
}
