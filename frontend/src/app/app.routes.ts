import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio';

export const routes: Routes = [
  {
    path: '',
    component: InicioComponent,
    title: 'Inicio - PokeStock'
  },
  {
    path: 'productos',
    loadComponent: () =>
      import('./components/productos/productos')
        .then(m => m.Productos),
    title: 'Productos - PokeStock'
  },
  {
    path: 'productos/nuevo',
    loadComponent: () =>
      import('./components/producto-formulario/producto-formulario')
        .then(m => m.ProductoFormulario),
    title: 'Registrar producto - PokeStock'
  },
  {
    path: 'productos/editar/:id',
    loadComponent: () =>
      import('./components/producto-formulario/producto-formulario')
        .then(m => m.ProductoFormulario),
    title: 'Editar producto - PokeStock'
  },
  {
    path: 'productos/:id',
    loadComponent: () =>
      import('./components/producto-detalle/producto-detalle')
        .then(m => m.ProductoDetalle),
    title: 'Detalle del producto - PokeStock'
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/pagina-no-encontrada/pagina-no-encontrada')
        .then(m => m.PaginaNoEncontrada),
    title: 'Página no encontrada - PokeStock'
  }
];