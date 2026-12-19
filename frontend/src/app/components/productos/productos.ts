import {
  Component,
  computed,
  inject,
  OnInit,
  OnDestroy,
  signal
} from '@angular/core';

import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/Producto';
import { ProductoTarjeta } from '../producto-tarjeta/producto-tarjeta';

@Component({
  selector: 'app-productos',
  imports: [ProductoTarjeta],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit, OnDestroy {

  private productoService = inject(ProductoService);

  productos = signal<Producto[]>([]);
  cargando = signal(false);
  eliminando = signal(false);
  error = signal('');

  notificacion = signal('');

  // Texto ingresado en la barra de busqueda
  busqueda = signal('');

  private temporizador: ReturnType<typeof setTimeout> | null = null;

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

  // Filtra los productos mientras el usuario escribe
  productosFiltrados = computed(() => {

    const texto = this.busqueda()
      .trim()
      .toLocaleLowerCase('es');

    if (!texto) {
      return this.productos();
    }

    return this.productos().filter(producto =>
      producto.nombre
        .toLocaleLowerCase('es')
        .includes(texto)
    );
  });

  actualizarBusqueda(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.busqueda.set(input.value);
  }

  limpiarBusqueda(): void {
    this.busqueda.set('');
  }

  ngOnInit(): void {
    this.cargarProductos();
  }

  ngOnDestroy(): void {
    if (this.temporizador !== null) {
      clearTimeout(this.temporizador);
    }
  }

  mostrarNotificacion(mensaje: string): void {

    if (this.temporizador !== null) {
      clearTimeout(this.temporizador);
    }

    this.notificacion.set(mensaje);

    this.temporizador = setTimeout(() => {
      this.notificacion.set('');
      this.temporizador = null;
    }, 3000);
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
        this.error.set(
          'No se pudieron cargar los productos. Verifique que json-server esté funcionando.'
        );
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
        this.error.set(
          'No se pudo eliminar el producto. Verifique que json-server esté funcionando.'
        );

        this.eliminando.set(false);
      }
    });
  }
}