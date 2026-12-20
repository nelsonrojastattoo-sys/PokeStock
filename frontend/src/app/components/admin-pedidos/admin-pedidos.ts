import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { PedidoService } from '../../services/pedido';
import { ProductoService } from '../../services/producto';
import { Pedido } from '../../models/Pedido';
import { Producto } from '../../models/Producto';

type FiltroPedido = 'Pendiente' | 'Confirmado' | 'Enviado' | 'Todos';

@Component({
  selector: 'app-admin-pedidos',
  imports: [],
  templateUrl: './admin-pedidos.html',
  styleUrl: './admin-pedidos.css'
})
export class AdminPedidos implements OnInit {

  private pedidoService = inject(PedidoService);
  private productoService = inject(ProductoService);

  pedidos = signal<Pedido[]>([]);
  cargando = signal(false);
  error = signal('');
  actualizandoId = signal<string | null>(null);

  filtro = signal<FiltroPedido>('Pendiente');

  pedidosFiltrados = computed(() => {
    const filtroActual = this.filtro();

    if (filtroActual === 'Todos') {
      return this.pedidos();
    }

    return this.pedidos().filter(
      pedido => pedido.estado === filtroActual
    );
  });

  ngOnInit(): void {
    this.cargarPedidos();
  }

  cargarPedidos(): void {
    this.cargando.set(true);
    this.error.set('');

    this.pedidoService.obtenerPedidos().subscribe({
      next: pedidos => {
        this.pedidos.set(pedidos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los pedidos.');
        this.cargando.set(false);
      }
    });
  }

  cambiarFiltro(filtro: FiltroPedido): void {
    this.filtro.set(filtro);
  }

  // CONFIRMAR PAGO

  async confirmarPago(pedido: Pedido): Promise<void> {

    if (pedido.estado !== 'Pendiente' || this.actualizandoId() !== null) {
      return;
    }

    const confirmar = window.confirm(
      `¿Confirmar que se recibió el pago del pedido ${pedido.codigoPedido || pedido.id}?`
    );

    if (!confirmar) {
      return;
    }

    this.actualizandoId.set(pedido.id);
    this.error.set('');

    try {

      const pedidoActual = await firstValueFrom(
        this.pedidoService.obtenerPedido(pedido.id)
      );

      if (pedidoActual.estado !== 'Pendiente') {
        throw new Error('El pedido ya no está pendiente.');
      }

      const actualizado: Pedido = {
        ...pedidoActual,
        estado: 'Confirmado'
      };

      const guardado = await firstValueFrom(
        this.pedidoService.actualizarPedido(actualizado)
      );

      this.pedidos.update(lista =>
        lista.map(actual =>
          actual.id === guardado.id ? guardado : actual
        )
      );

    } catch {
      this.error.set(
        'No se pudo confirmar el pago. Verifique el estado del pedido.'
      );

      this.cargarPedidos();

    } finally {
      this.actualizandoId.set(null);
    }
  }

  // MARCAR COMO ENVIADO

  async marcarEnviado(pedido: Pedido): Promise<void> {

    if (pedido.estado !== 'Confirmado' || this.actualizandoId() !== null) {
      return;
    }

    this.actualizandoId.set(pedido.id);
    this.error.set('');

    try {

      const pedidoActual = await firstValueFrom(
        this.pedidoService.obtenerPedido(pedido.id)
      );

      if (pedidoActual.estado !== 'Confirmado') {
        throw new Error('El pago del pedido no está confirmado.');
      }

      const actualizado: Pedido = {
        ...pedidoActual,
        estado: 'Enviado'
      };

      const guardado = await firstValueFrom(
        this.pedidoService.actualizarPedido(actualizado)
      );

      this.pedidos.update(lista =>
        lista.map(actual =>
          actual.id === guardado.id ? guardado : actual
        )
      );

    } catch {
      this.error.set(
        'No se pudo marcar el pedido como enviado. Verifique su estado.'
      );

      this.cargarPedidos();

    } finally {
      this.actualizandoId.set(null);
    }
  }

  // CANCELAR PEDIDO Y DEVOLVER INVENTARIO

  async cancelarPedido(pedido: Pedido): Promise<void> {

    if (pedido.estado !== 'Pendiente' || this.actualizandoId() !== null) {
      return;
    }

    const confirmar = window.confirm(
      `¿Cancelar el pedido ${pedido.codigoPedido || pedido.id} y devolver sus productos al inventario?`
    );

    if (!confirmar) {
      return;
    }

    this.actualizandoId.set(pedido.id);
    this.error.set('');

    const productosModificados: Producto[] = [];
    let pedidoActualizado = false;

    try {

      const pedidoActual = await firstValueFrom(
        this.pedidoService.obtenerPedido(pedido.id)
      );

      if (pedidoActual.estado !== 'Pendiente') {
        throw new Error('El pedido ya no está pendiente.');
      }

      const cantidades = new Map<string, number>();

      for (const item of pedidoActual.productos) {

        if (!Number.isInteger(item.cantidad) || item.cantidad <= 0) {
          throw new Error('El pedido contiene cantidades inválidas.');
        }

        cantidades.set(
          item.productoId,
          (cantidades.get(item.productoId) || 0) + item.cantidad
        );
      }

      if (cantidades.size === 0) {
        throw new Error('El pedido no contiene productos.');
      }

      const productos: Producto[] = [];

      for (const id of cantidades.keys()) {

        const producto = await firstValueFrom(
          this.productoService.obtenerProducto(id)
        );

        productos.push(producto);
      }

      for (const producto of productos) {

        const cantidad = cantidades.get(producto.id) || 0;

        await firstValueFrom(
          this.productoService.actualizarStock(
            producto.id,
            producto.stock + cantidad
          )
        );

        productosModificados.push(producto);
      }

      const pedidoCancelado: Pedido = {
        ...pedidoActual,
        estado: 'Cancelado'
      };

      const guardado = await firstValueFrom(
        this.pedidoService.actualizarPedido(pedidoCancelado)
      );

      pedidoActualizado = true;

      this.pedidos.update(lista =>
        lista.map(actual =>
          actual.id === guardado.id ? guardado : actual
        )
      );

    } catch {

      let restauracionCompleta = true;

      if (!pedidoActualizado) {

        for (const producto of productosModificados.reverse()) {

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
      }

      this.error.set(
        restauracionCompleta
          ? 'No se pudo completar la cancelación. Verifique el pedido y el inventario antes de intentarlo nuevamente.'
          : 'Error al restaurar el inventario. Se requiere revisión administrativa.'
      );

      try {

        const pedidos = await firstValueFrom(
          this.pedidoService.obtenerPedidos()
        );

        this.pedidos.set(pedidos);

      } catch {
        this.error.set(
          'No se pudo verificar el estado de los pedidos. Revise el inventario antes de continuar.'
        );
      }

    } finally {
      this.actualizandoId.set(null);
    }
  }
}