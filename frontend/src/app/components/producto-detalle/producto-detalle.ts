import {
  Component,
  inject,
  input,
  OnInit,
  signal,
  ChangeDetectorRef
} from '@angular/core';

import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/Producto';

@Component({
  selector: 'app-producto-detalle',
  imports: [RouterLink],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css'
})
export class ProductoDetalle implements OnInit {

  id = input.required<string>();

  private productoService = inject(ProductoService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  producto = signal<Producto | null>(null);
  cargando = signal(false);
  error = signal('');

  origenAdmin = signal(false);

  ngOnInit(): void {
    const origen = this.route.snapshot.queryParamMap.get('origen');

    this.origenAdmin.set(origen === 'admin');

    this.cargarProducto();
  }

  cargarProducto(): void {
    this.cargando.set(true);
    this.error.set('');

    this.productoService.obtenerProducto(this.id()).subscribe({
      next: (datos) => {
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

  rutaRegreso(): string {
    return this.origenAdmin()
      ? '/admin/productos'
      : '/productos';
  }
}