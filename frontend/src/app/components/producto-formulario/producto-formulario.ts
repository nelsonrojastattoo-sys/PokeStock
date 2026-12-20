import {
  Component,
  inject,
  OnInit,
  signal,
  ChangeDetectorRef
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ProductoService } from '../../services/producto';
import { CategoriaService } from '../../services/categoria';

import {
  Producto,
  Rareza,
  TipoProducto
} from '../../models/Producto';

import { Categoria } from '../../models/Categoria';

@Component({
  selector: 'app-producto-formulario',
  imports: [FormsModule, RouterLink],
  templateUrl: './producto-formulario.html',
  styleUrl: './producto-formulario.css'
})
export class ProductoFormulario implements OnInit {

  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  guardando = signal(false);
  cargando = signal(false);
  cargandoCategorias = signal(true);

  error = signal('');
  errorCategorias = signal('');
  modoEdicion = signal(false);

  categorias = signal<Categoria[]>([]);

  producto: Producto = {
    id: '',
    nombre: '',
    descripcion: '',
    imagen: '',
    precio: 0,
    stock: 0,
    rareza: 'Comun',
    tipoProducto: 'Carta',
    categoriaId: 'CAT001'
  };

  rarezas: Rareza[] = [
    'Comun',
    'Infrecuente',
    'Rara',
    'UltraRara',
    'Secreta'
  ];

  tiposProducto: TipoProducto[] = [
    'Carta',
    'Sobre',
    'ETB',
    'BoosterBox'
  ];

  ngOnInit(): void {

    this.cargarCategorias();

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.modoEdicion.set(true);
      this.cargarProducto(id);
    }
  }

  cargarCategorias(): void {

    this.cargandoCategorias.set(true);
    this.errorCategorias.set('');

    this.categoriaService.obtenerCategorias().subscribe({
      next: datos => {

        this.categorias.set(datos);

        if (
          !this.modoEdicion() &&
          datos.length > 0 &&
          !datos.some(
            categoria => categoria.id === this.producto.categoriaId
          )
        ) {
          this.producto.categoriaId = datos[0].id;
        }

        this.cargandoCategorias.set(false);
        this.cdr.detectChanges();
      },
      error: () => {

        this.errorCategorias.set(
          'No se pudieron cargar las categorías.'
        );

        this.cargandoCategorias.set(false);
        this.cdr.detectChanges();
      }
    });
  }

  cargarProducto(id: string): void {

    this.cargando.set(true);
    this.error.set('');

    this.productoService.obtenerProducto(id).subscribe({
      next: producto => {

        this.producto = producto;

        this.cargando.set(false);
        this.cdr.detectChanges();
      },
      error: () => {

        this.error.set('No se pudo cargar el producto.');

        this.cargando.set(false);
        this.cdr.detectChanges();
      }
    });
  }

  guardarProducto(): void {

    if (
      this.cargando() ||
      this.guardando() ||
      this.cargandoCategorias()
    ) {
      return;
    }

    if (
      !this.producto.nombre.trim() ||
      !Number.isFinite(this.producto.precio) ||
      this.producto.precio <= 0 ||
      !Number.isInteger(this.producto.stock) ||
      this.producto.stock < 0
    ) {
      this.error.set(
        'Ingrese un nombre, un precio mayor que cero y un stock entero no negativo.'
      );
      return;
    }

    if (
      !this.categorias().some(
        categoria => categoria.id === this.producto.categoriaId
      )
    ) {
      this.error.set(
        'Seleccione una categoría válida.'
      );
      return;
    }

    this.guardando.set(true);
    this.error.set('');

    if (this.modoEdicion()) {

      this.productoService.actualizarProducto(this.producto).subscribe({
        next: () => {

          this.guardando.set(false);
          this.router.navigate(['/admin/productos']);
        },
        error: () => {

          this.guardando.set(false);
          this.error.set('No se pudo actualizar el producto.');
          this.cdr.detectChanges();
        }
      });

    } else {

      const nuevoProducto: Producto = {
        ...this.producto,
        id: `PROD${Date.now()}`
      };

      this.productoService.crearProducto(nuevoProducto).subscribe({
        next: () => {

          this.guardando.set(false);
          this.router.navigate(['/admin/productos']);
        },
        error: () => {

          this.guardando.set(false);
          this.error.set('No se pudo registrar el producto.');
          this.cdr.detectChanges();
        }
      });
    }
  }
}