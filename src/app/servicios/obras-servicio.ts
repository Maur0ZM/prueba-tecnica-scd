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

}
