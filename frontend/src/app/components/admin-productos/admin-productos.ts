import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/Producto';

@Component({
  selector: 'app-admin-productos',
  imports: [RouterLink],
  templateUrl: './admin-productos.html',
  styleUrl: './admin-productos.css'
})
export class AdminProductos implements OnInit {

  private productoService = inject(ProductoService);

  productos = signal<Producto[]>([]);
  cargando = signal(false);
  eliminando = signal(false);
  error = signal('');

  totalProductos = computed(() => this.productos().length);

  productosStockBajo = computed(() =>
    this.productos().filter(
      producto => producto.stock > 0 && producto.stock <= 5
    ).length
  );

  productosAgotados = computed(() =>
    this.productos().filter(
      producto => producto.stock <= 0
    ).length
  );

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.cargando.set(true);
    this.error.set('');

    this.productoService.obtenerProductos().subscribe({
      next: (datos) => {
        this.productos.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los productos.');
        this.cargando.set(false);
      }
    });
  }

  eliminarProducto(producto: Producto): void {
    if (this.eliminando()) {
      return;
    }

    const confirmar = window.confirm(
      `¿Está seguro de eliminar el producto ${producto.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.eliminando.set(true);
    this.error.set('');

    this.productoService.eliminarProducto(producto.id).subscribe({
      next: () => {
        this.productos.update(lista =>
          lista.filter(item => item.id !== producto.id)
        );
        this.eliminando.set(false);
      },
      error: () => {
        this.error.set('No se pudo eliminar el producto.');
        this.eliminando.set(false);
      }
    });
  }
}