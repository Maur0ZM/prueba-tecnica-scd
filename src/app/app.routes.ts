import { Routes } from '@angular/router';
import { ListaObras } from './componentes/lista-obras/lista-obras';

export const routes: Routes = [
    { path: 'obras', component: ListaObras },
    { path: '', redirectTo: 'obras', pathMatch: 'full' }
];
