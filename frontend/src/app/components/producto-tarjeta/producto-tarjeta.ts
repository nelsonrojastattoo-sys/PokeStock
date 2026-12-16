import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Producto } from '../../models/Producto';
import { EstadoStockPipe } from '../../pipes/estado-stock-pipe';

@Component({
  selector: 'app-producto-tarjeta',
  imports: [CurrencyPipe, EstadoStockPipe, RouterLink],
  templateUrl: './producto-tarjeta.html',
  styleUrl: './producto-tarjeta.css'
})
export class ProductoTarjeta {

  producto = input.required<Producto>();

  eliminando = input<boolean>(false);

  solicitarEliminacion = output<Producto>();

  eliminar(): void {
    this.solicitarEliminacion.emit(this.producto());
  }

}