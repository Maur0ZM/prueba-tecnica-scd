import { Routes } from '@angular/router';
import { ListaObras } from './componentes/lista-obras/lista-obras';
import { DetalleObra } from './componentes/detalle-obra/detalle-obra';

export const routes: Routes = [
    { path: 'obras', component: ListaObras },
    { path: '', redirectTo: 'obras', pathMatch: 'full' },
    { path: 'obras/:id', component: DetalleObra }
];
