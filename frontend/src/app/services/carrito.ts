import { Injectable, computed, signal } from '@angular/core';
import { Producto } from '../models/Producto';

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private itemsSignal = signal<ItemCarrito[]>([]);

  items = this.itemsSignal.asReadonly();

  cantidadTotal = computed(() =>
    this.itemsSignal().reduce(
      (total, item) => total + item.cantidad,
      0
    )
  );

  totalCompra = computed(() =>
    this.itemsSignal().reduce(
      (total, item) =>
        total + item.producto.precio * item.cantidad,
      0
    )
  );

  agregarProducto(producto: Producto): void {
    if (producto.stock <= 0) {
      return;
    }

    this.itemsSignal.update(items => {
      const existente = items.find(
        item => item.producto.id === producto.id
      );

      if (existente) {
        return items.map(item =>
          item.producto.id === producto.id
            ? {
                ...item,
                cantidad: Math.min(
                  item.cantidad + 1,
                  producto.stock
                )
              }
            : item
        );
      }

      return [...items, { producto, cantidad: 1 }];
    });
  }

  eliminarProducto(id: string): void {
    this.itemsSignal.update(items =>
      items.filter(item => item.producto.id !== id)
    );
  }

  cambiarCantidad(id: string, cantidad: number): void {
    if (!Number.isFinite(cantidad)) {
      return;
    }

    this.itemsSignal.update(items =>
      items.map(item =>
        item.producto.id === id
          ? {
              ...item,
              cantidad: Math.max(
                1,
                Math.min(
                  Math.trunc(cantidad),
                  item.producto.stock
                )
              )
            }
          : item
      )
    );
  }

  vaciarCarrito(): void {
    this.itemsSignal.set([]);
  }
}