import { Directive, HostListener, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appUppercase]',
  standalone: true,
})
export class UppercaseDirective {
  private readonly ngControl = inject(NgControl);

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;

    const upperValue = input.value.toUpperCase();

    input.value = upperValue;

    this.ngControl.control?.setValue(upperValue, {
      emitEvent: false,
    });
  }
}
