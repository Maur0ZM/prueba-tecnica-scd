import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ObrasServicio } from '../../servicios/obras-servicio';
import { Obra } from '../../modelos/obra';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-detalle-obra',
  styleUrl: './detalle-obra.scss',
  templateUrl: './detalle-obra.html',
})
export class DetalleObra {
  private readonly ruta = inject(ActivatedRoute);
  private readonly obrasServicio = inject(ObrasServicio);

  protected readonly obra = signal<Obra | null>(null);

  constructor() {
    const id = Number(this.ruta.snapshot.paramMap.get('id'));
    this.obrasServicio.obtener(id).subscribe((obra) => {
      this.obra.set(obra);
    });
  }
}
