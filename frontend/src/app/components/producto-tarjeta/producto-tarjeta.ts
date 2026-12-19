import { Component, input, output, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Producto } from '../../models/Producto';
import { EstadoStockPipe } from '../../pipes/estado-stock-pipe';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-producto-tarjeta',
  imports: [CurrencyPipe, EstadoStockPipe, RouterLink],
  templateUrl: './producto-tarjeta.html',
  styleUrl: './producto-tarjeta.css'
})
export class ProductoTarjeta {

  private carritoService = inject(CarritoService);

  producto = input.required<Producto>();
  eliminando = input<boolean>(false);

  solicitarEliminacion = output<Producto>();
  productoAgregado = output<string>();

  agregarAlCarrito(): void {
    const productoActual = this.producto();

    const cantidadAnterior = this.carritoService.items()
      .find(item => item.producto.id === productoActual.id)?.cantidad ?? 0;

    this.carritoService.agregarProducto(productoActual);

    const cantidadActual = this.carritoService.items()
      .find(item => item.producto.id === productoActual.id)?.cantidad ?? 0;

    if (cantidadActual > cantidadAnterior) {
      this.productoAgregado.emit(
        `${productoActual.nombre} agregado al carrito.`
      );
    } else {
      this.productoAgregado.emit(
        `No puedes agregar más unidades de ${productoActual.nombre}.`
      );
    }
  }

  eliminar(): void {
    this.solicitarEliminacion.emit(this.producto());
  }
}