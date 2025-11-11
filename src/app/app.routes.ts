import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LibroListaComponent } from './components/libro-lista/libro-lista';
import { LibroFormComponent } from './components/libro-form/libro-form';
import { LibroDetalleComponent } from './components/libro-detalle/libro-detalle';

export const routes: Routes = [
  { path: '', redirectTo: '/libros', pathMatch: 'full' },
  { path: 'libros', component: LibroListaComponent },
  { path: 'libro/nuevo', component: LibroFormComponent },
  { path: 'libro/editar/:id', component: LibroFormComponent },
  { path: 'libro/:id', component: LibroDetalleComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }