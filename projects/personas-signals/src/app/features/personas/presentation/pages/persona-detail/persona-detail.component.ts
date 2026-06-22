import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonaFacade } from '../../../application/facade/persona.facade';
import { CardComponent } from '../../../../../shared/component/card/card.component';

@Component({
  selector: 'app-persona-detail',
  standalone: true,
  imports: [CommonModule, CardComponent],
  templateUrl: './persona-detail.component.html',
})
export class PersonaDetailComponent implements OnInit {
  private readonly facade = inject(PersonaFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly persona = this.facade.selectedPersona;
  readonly loading = this.facade.loading;
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.facade.loadPersona(id).subscribe();
  }

  regresar(): void {
    this.router.navigate(['..'], {
      relativeTo: this.route,
    });
  }
}
