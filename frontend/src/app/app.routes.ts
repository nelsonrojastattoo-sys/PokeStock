import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'productos',
    pathMatch: 'full'
  },
  {
    path: 'productos',
    loadComponent: () =>
      import('./components/productos/productos')
        .then(m => m.Productos),
    title: 'Productos - PokéStock'
  },
  {
    path: 'carrito',
    loadComponent: () =>
      import('./components/carrito/carrito')
        .then(m => m.Carrito),
    title: 'Carrito - PokéStock'
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./components/admin/admin')
        .then(m => m.Admin),
    title: 'Administración - PokéStock'
  },
  {
    path: 'admin/productos',
    loadComponent: () =>
      import('./components/admin-productos/admin-productos')
        .then(m => m.AdminProductos),
    title: 'Gestión de productos - PokéStock'
  },
  {
    path: 'admin/pedidos',
    loadComponent: () =>
      import('./components/admin-pedidos/admin-pedidos')
        .then(m => m.AdminPedidos),
    title: 'Gestión de pedidos - PokéStock'
  },
  {
    path: 'admin/categorias',
    loadComponent: () =>
      import('./components/admin-categorias/admin-categorias')
        .then(m => m.AdminCategorias),
    title: 'Gestión de categorías - PokéStock'
  },
  {
    path: 'productos/nuevo',
    loadComponent: () =>
      import('./components/producto-formulario/producto-formulario')
        .then(m => m.ProductoFormulario),
    title: 'Registrar producto - PokéStock'
  },
  {
    path: 'productos/editar/:id',
    loadComponent: () =>
      import('./components/producto-formulario/producto-formulario')
        .then(m => m.ProductoFormulario),
    title: 'Editar producto - PokéStock'
  },
  {
    path: 'productos/:id',
    loadComponent: () =>
      import('./components/producto-detalle/producto-detalle')
        .then(m => m.ProductoDetalle),
    title: 'Detalle del producto - PokéStock'
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/pagina-no-encontrada/pagina-no-encontrada')
        .then(m => m.PaginaNoEncontrada),
    title: 'Página no encontrada - PokéStock'
  }
];