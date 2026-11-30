import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ObrasServicio } from '../../servicios/obras-servicio';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-formulario-obra',
  styleUrl: './formulario-obra.scss',
  templateUrl: './formulario-obra.html',
})
export class FormularioObra {
  private readonly router = inject(Router);
  private readonly obrasServicio = inject(ObrasServicio);
  private readonly ruta = inject(ActivatedRoute);
  protected id: number | null = null;

  constructor() {
    const idTexto = this.ruta.snapshot.paramMap.get('id');
    if (idTexto) {
      this.id = Number(idTexto);
      this.obrasServicio.obtener(this.id).subscribe((obra) => {
        this.formulario.patchValue(obra);
      });
    }
  }

  protected readonly formulario = new FormGroup({
    titulo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(60)],
    }),
    fechaCreacion: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    descripcion: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)],
    }),
    vigente: new FormControl(false, {
      nonNullable: true,
    }),
    calificacion: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(5)],
    }),
    reproducciones: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern('^[0-9]+$')],
    }),
  });

  protected guardar(): void {
    const obra = this.formulario.getRawValue();
    if (!confirm(`¿Desea guardar "${obra.titulo}"?`)) {
      return;
    }

    if (this.id !== null) {
      this.obrasServicio.actualizar(this.id, { id: this.id, ...obra }).subscribe(() => {
        this.router.navigate(['/obras']);
      });
    } else {
      this.obrasServicio.crear(obra).subscribe(() => {
        this.router.navigate(['/obras']);
      });
    }
  }
}
