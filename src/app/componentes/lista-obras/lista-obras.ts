import { Component, inject } from '@angular/core';
import { ObrasServicio } from '../../servicios/obras-servicio';
import { AsyncPipe, DatePipe } from '@angular/common';

@Component({
  imports: [AsyncPipe, DatePipe],
  selector: 'app-lista-obras',
  styleUrl: './lista-obras.scss',
  templateUrl: './lista-obras.html',
})
export class ListaObras {
  private readonly obrasServicio = inject(ObrasServicio);

  protected readonly obras$ = this.obrasServicio.listar();
}
