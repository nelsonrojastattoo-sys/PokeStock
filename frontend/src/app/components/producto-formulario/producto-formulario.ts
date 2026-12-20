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
import {
  Producto,
  Rareza,
  TipoProducto
} from '../../models/Producto';

@Component({
  selector: 'app-producto-formulario',
  imports: [FormsModule, RouterLink],
  templateUrl: './producto-formulario.html',
  styleUrl: './producto-formulario.css'
})
export class ProductoFormulario implements OnInit {

  private productoService = inject(ProductoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  guardando = signal(false);
  cargando = signal(false);
  error = signal('');
  modoEdicion = signal(false);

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
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.modoEdicion.set(true);
      this.cargarProducto(id);
    }
  }

  cargarProducto(id: string): void {
    this.cargando.set(true);
    this.error.set('');

    this.productoService.obtenerProducto(id).subscribe({
      next: (producto) => {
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

    if (this.cargando() || this.guardando()) {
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