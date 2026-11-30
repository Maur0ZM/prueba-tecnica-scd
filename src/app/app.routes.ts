import { Routes } from '@angular/router';
import { ListaObras } from './componentes/lista-obras/lista-obras';
import { DetalleObra } from './componentes/detalle-obra/detalle-obra';
import { FormularioObra } from './componentes/formulario-obra/formulario-obra';

export const routes: Routes = [
  { path: 'obras', component: ListaObras },
  { path: 'obras/nueva', component: FormularioObra },
  { path: 'obras/:id', component: DetalleObra },
  { path: 'obras/:id/editar', component: FormularioObra },
  { path: '', redirectTo: 'obras', pathMatch: 'full' },
];
