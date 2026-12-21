import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { CarritoService } from '../../services/carrito';
import { PedidoService } from '../../services/pedido';
import { Pedido } from '../../models/Pedido';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito {

  carritoService = inject(CarritoService);

  private pedidoService = inject(PedidoService);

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

    try {

      const codigoPedido = await firstValueFrom(
        this.pedidoService.generarCodigoPedido()
      );

      const pedido: Pedido = {
        id: `PED${Date.now()}`,
        codigoPedido,
        cliente: this.nombreCliente.trim(),
        whatsapp: whatsappNormalizado,
        fecha: new Date().toISOString(),

        productos: itemsCompra.map(item => ({
          productoId: item.producto.id,
          nombre: item.producto.nombre,
          precio: item.producto.precio,
          cantidad: item.cantidad,
          subtotal: item.producto.precio * item.cantidad
        })),

        total: itemsCompra.reduce(
          (total, item) =>
            total + item.producto.precio * item.cantidad,
          0
        ),

        estado: 'Pendiente'
      };

      const pedidoGuardado = await firstValueFrom(
        this.pedidoService.crearPedido(pedido)
      );

      this.carritoService.vaciarCarrito();

      this.nombreCliente = '';
      this.whatsappCliente = '';

      this.mensaje.set(
        `Pedido ${pedidoGuardado.codigoPedido || pedidoGuardado.id} registrado correctamente. Inventario actualizado. Nos comunicaremos por WhatsApp para coordinar el pago.`
      );

    } catch {

      this.mensaje.set(
        'No se pudo completar la compra. Verifique las existencias y el estado del pedido antes de intentar nuevamente.'
      );

    } finally {
      this.procesando.set(false);
    }
  }
}