import { Component, inject, signal } from '@angular/core';
import { ObrasServicio } from '../../servicios/obras-servicio';
import { DatePipe } from '@angular/common';
import { Obra } from '../../modelos/obra';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-lista-obras',
  styleUrl: './lista-obras.scss',
  templateUrl: './lista-obras.html',
})
export class ListaObras {
  private readonly obrasServicio = inject(ObrasServicio);

  protected readonly obras = signal<Obra[]>([]);

  constructor () {
    this.cargarObras();
  }

  private cargarObras(): void {
    this.obrasServicio.listar().subscribe((obras) => {
      this.obras.set(obras);
    });
  }

  protected eliminarObra(obra: Obra): void {
    if (!confirm(`¿Eliminar "${obra.titulo}"?`)) {
      return;
    }
    this.obrasServicio.eliminar(obra.id).subscribe(() => {
      this.cargarObras();
    });
  }
}
