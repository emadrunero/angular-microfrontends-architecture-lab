import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appOnlyNumbers]',
  standalone: true,
})
export class OnlyNumbersDirective {
  private readonly allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.allowedKeys.includes(event.key)) {
      return;
    }

    const regex = /^[0-9]$/;

    if (!regex.test(event.key)) {
      event.preventDefault();
    }
  }
}
