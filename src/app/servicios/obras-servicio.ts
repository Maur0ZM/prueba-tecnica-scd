import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Obra } from '../modelos/obra';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ObrasServicio {
  private readonly http = inject(HttpClient);
  private readonly urlApi = 'http://localhost:3000/obras';

  listar(): Observable<Obra[]> {
    return this.http.get<Obra[]>(this.urlApi);
  }

  obtener(id: number): Observable<Obra> {
    return this.http.get<Obra>(`${this.urlApi}/${id}`);
  }

  crear(obra: Omit<Obra, 'id'>): Observable<Obra> {
    return this.http.post<Obra>(this.urlApi, obra);
  }

  actualizar(id: number, obra: Obra): Observable<Obra> {
    return this.http.put<Obra>(`${this.urlApi}/${id}`, obra);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.urlApi}/${id}`);
  }
}
