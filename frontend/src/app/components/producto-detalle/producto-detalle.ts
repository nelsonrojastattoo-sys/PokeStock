import {
  Component,
  inject,
  input,
  OnInit,
  signal,
  computed,
  ChangeDetectorRef
} from '@angular/core';

import { ActivatedRoute, RouterLink } from '@angular/router';

import { ProductoService } from '../../services/producto';
import { CategoriaService } from '../../services/categoria';

import { Producto } from '../../models/Producto';
import { Categoria } from '../../models/Categoria';

@Component({
  selector: 'app-producto-detalle',
  imports: [RouterLink],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css'
})
export class ProductoDetalle implements OnInit {

  id = input.required<string>();

  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);

  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  producto = signal<Producto | null>(null);
  categorias = signal<Categoria[]>([]);

  cargando = signal(false);
  error = signal('');

  origenAdmin = signal(false);

  nombreCategoria = computed(() => {

    const productoActual = this.producto();

    if (!productoActual) {
      return '';
    }

    const categoria = this.categorias().find(
      item => item.id === productoActual.categoriaId
    );

    return categoria?.nombre || productoActual.categoriaId;
  });

  ngOnInit(): void {

    const origen = this.route.snapshot.queryParamMap.get('origen');

    this.origenAdmin.set(origen === 'admin');

    this.cargarProducto();
    this.cargarCategorias();
  }

  cargarProducto(): void {

    this.cargando.set(true);
    this.error.set('');

    this.productoService.obtenerProducto(this.id()).subscribe({
      next: datos => {
        this.producto.set(datos);
        this.cargando.set(false);
        this.cdr.detectChanges();
      },
      error: () => {
        this.error.set(
          'No se pudo encontrar el producto solicitado.'
        );
        this.cargando.set(false);
        this.cdr.detectChanges();
      }
    });
  }

  cargarCategorias(): void {

    this.categoriaService.obtenerCategorias().subscribe({
      next: datos => {
        this.categorias.set(datos);
        this.cdr.detectChanges();
      },
      error: () => {
        // Se conserva el código de categoría si falla la consulta.
      }
    });
  }

  rutaRegreso(): string {

    return this.origenAdmin()
      ? '/admin/productos'
      : '/productos';
  }
}