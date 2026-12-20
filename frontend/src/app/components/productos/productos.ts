import {
  Component,
  computed,
  inject,
  OnInit,
  OnDestroy,
  signal
} from '@angular/core';

import { ProductoService } from '../../services/producto';
import { CategoriaService } from '../../services/categoria';

import { Producto } from '../../models/Producto';
import { Categoria } from '../../models/Categoria';

import { ProductoTarjeta } from '../producto-tarjeta/producto-tarjeta';

@Component({
  selector: 'app-productos',
  imports: [ProductoTarjeta],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit, OnDestroy {

  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);

  productos = signal<Producto[]>([]);
  categorias = signal<Categoria[]>([]);

  cargando = signal(false);
  error = signal('');
  errorCategorias = signal('');

  notificacion = signal('');

  busqueda = signal('');
  categoriaSeleccionada = signal('');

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

  productosFiltrados = computed(() => {

    const texto = this.busqueda()
      .trim()
      .toLocaleLowerCase('es');

    const categoria = this.categoriaSeleccionada();

    return this.productos().filter(producto => {

      const coincideNombre =
        !texto ||
        producto.nombre
          .toLocaleLowerCase('es')
          .includes(texto);

      const coincideCategoria =
        !categoria ||
        producto.categoriaId === categoria;

      return coincideNombre && coincideCategoria;

    });

  });

  actualizarBusqueda(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.busqueda.set(input.value);
  }

  limpiarBusqueda(): void {
    this.busqueda.set('');
  }

  actualizarCategoria(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.categoriaSeleccionada.set(select.value);
  }

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarCategorias();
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
      next: datos => {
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

  cargarCategorias(): void {

    this.errorCategorias.set('');

    this.categoriaService.obtenerCategorias().subscribe({
      next: datos => {
        this.categorias.set(datos);
      },
      error: () => {
        this.errorCategorias.set(
          'No se pudieron cargar las categorías.'
        );
      }
    });
  }
}
