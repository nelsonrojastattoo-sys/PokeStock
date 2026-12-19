import { Component, inject, signal } from '@angular/core';
import { firstValueFrom, forkJoin } from 'rxjs';

import { CarritoService } from '../../services/carrito';
import { PedidoService } from '../../services/pedido';
import { ProductoService } from '../../services/producto';
import { Pedido } from '../../models/Pedido';
import { Producto } from '../../models/Producto';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito {

  carritoService = inject(CarritoService);

  private pedidoService = inject(PedidoService);
  private productoService = inject(ProductoService);

  items = this.carritoService.items;
  cantidadTotal = this.carritoService.cantidadTotal;
  totalCompra = this.carritoService.totalCompra;

  procesando = signal(false);
  mensaje = signal('');

  nombreCliente = '';
  whatsappCliente = '';

  eliminarProducto(id: string): void {
    this.carritoService.eliminarProducto(id);
  }

  cambiarCantidad(event: Event, id: string): void {
    const input = event.target as HTMLInputElement;
    const cantidad = Number(input.value);

    this.carritoService.cambiarCantidad(id, cantidad);

    const itemActualizado = this.items().find(
      item => item.producto.id === id
    );

    if (itemActualizado) {
      input.value = String(itemActualizado.cantidad);
    }
  }

  vaciarCarrito(): void {
    this.carritoService.vaciarCarrito();
  }

  async finalizarCompra(): Promise<void> {

    if (this.procesando()) {
      return;
    }

    if (!this.nombreCliente.trim()) {
      this.mensaje.set('Ingrese su nombre para continuar.');
      return;
    }

    const whatsapp = this.whatsappCliente.trim();

    if (!whatsapp) {
      this.mensaje.set(
        'Ingrese su número de WhatsApp para coordinar el pago.'
      );
      return;
    }

    // Acepta números de Costa Rica con o sin código +506.
    const numeroLimpio = whatsapp.replace(/[\s()-]/g, '');

    if (!/^(?:\+506|506)?[2-9]\d{7}$/.test(numeroLimpio)) {
      this.mensaje.set(
        'Ingrese un número válido de Costa Rica, por ejemplo 8888-8888.'
      );
      return;
    }

    const numeroNacional = numeroLimpio.slice(-8);
    const whatsappNormalizado = `+506${numeroNacional}`;

    const itemsCompra = [...this.items()];

    if (itemsCompra.length === 0) {
      this.mensaje.set('El carrito está vacío.');
      return;
    }

    this.procesando.set(true);
    this.mensaje.set('');

    const productosModificados: Producto[] = [];

    try {

      const productosActualizados = await firstValueFrom(
        forkJoin(
          itemsCompra.map(item =>
            this.productoService.obtenerProducto(item.producto.id)
          )
        )
      );

      const sinStock = itemsCompra.find((item, indice) => {
        const productoActual = productosActualizados[indice];

        return (
          !productoActual ||
          !Number.isInteger(item.cantidad) ||
          item.cantidad < 1 ||
          item.cantidad > productoActual.stock
        );
      });

      if (sinStock) {
        this.mensaje.set(
          `No hay suficientes existencias de ${sinStock.producto.nombre}.`
        );
        return;
      }

      const codigoPedido = await firstValueFrom(
        this.pedidoService.generarCodigoPedido()
      );

      const pedido: Pedido = {
        id: `PED${Date.now()}`,
        codigoPedido,
        cliente: this.nombreCliente.trim(),
        whatsapp: whatsappNormalizado,
        fecha: new Date().toISOString(),

        productos: itemsCompra.map((item, indice) => {
          const productoActual = productosActualizados[indice];

          return {
            productoId: productoActual.id,
            nombre: productoActual.nombre,
            precio: productoActual.precio,
            cantidad: item.cantidad,
            subtotal: productoActual.precio * item.cantidad
          };
        }),

        total: itemsCompra.reduce(
          (total, item, indice) =>
            total +
            productosActualizados[indice].precio * item.cantidad,
          0
        ),

        estado: 'Pendiente'
      };

      for (let i = 0; i < itemsCompra.length; i++) {

        const producto = productosActualizados[i];
        const cantidad = itemsCompra[i].cantidad;

        const nuevoStock = producto.stock - cantidad;

        await firstValueFrom(
          this.productoService.actualizarStock(
            producto.id,
            nuevoStock
          )
        );

        productosModificados.push(producto);
      }

      await firstValueFrom(
        this.pedidoService.crearPedido(pedido)
      );

      this.carritoService.vaciarCarrito();
      this.nombreCliente = '';
      this.whatsappCliente = '';

      this.mensaje.set(
        `Pedido ${codigoPedido} registrado correctamente. Inventario actualizado. Nos comunicaremos por WhatsApp para coordinar el pago.`
      );

    } catch {

      let restauracionCompleta = true;

      for (const producto of productosModificados) {
        try {
          await firstValueFrom(
            this.productoService.actualizarStock(
              producto.id,
              producto.stock
            )
          );
        } catch {
          restauracionCompleta = false;
        }
      }

      this.mensaje.set(
        restauracionCompleta
          ? 'No se pudo completar la compra. Verifique el pedido antes de intentar nuevamente.'
          : 'Ocurrió un error al actualizar el inventario. Se requiere revisión administrativa antes de intentar nuevamente.'
      );

    } finally {
      this.procesando.set(false);
    }
  }
}