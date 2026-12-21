import {
  Component,
  OnInit,
  inject,
  signal,
  computed
} from '@angular/core';

import { firstValueFrom } from 'rxjs';

import { PedidoService } from '../../services/pedido';
import { Pedido, EstadoPedido } from '../../models/Pedido';

type FiltroPedido =
  | 'Pendiente'
  | 'Confirmado'
  | 'Enviado'
  | 'Todos';

@Component({
  selector: 'app-admin-pedidos',
  imports: [],
  templateUrl: './admin-pedidos.html',
  styleUrl: './admin-pedidos.css'
})
export class AdminPedidos implements OnInit {

  private pedidoService = inject(PedidoService);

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

  private async actualizarEstado(
    pedido: Pedido,
    estado: EstadoPedido
  ): Promise<void> {

    if (this.actualizandoId() !== null) {
      return;
    }

    this.actualizandoId.set(pedido.id);
    this.error.set('');

    try {

      const pedidoActual = await firstValueFrom(
        this.pedidoService.obtenerPedido(pedido.id)
      );

      if (pedidoActual.estado !== pedido.estado) {
        throw new Error('El pedido cambió de estado.');
      }

      const actualizado: Pedido = {
        ...pedidoActual,
        estado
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
        'No se pudo actualizar el pedido. Verifique su estado.'
      );

      this.cargarPedidos();

    } finally {
      this.actualizandoId.set(null);
    }
  }

  async confirmarPago(pedido: Pedido): Promise<void> {

    if (pedido.estado !== 'Pendiente') {
      return;
    }

    const confirmar = window.confirm(
      `¿Confirmar que se recibió el pago del pedido ${pedido.codigoPedido || pedido.id}?`
    );

    if (!confirmar) {
      return;
    }

    await this.actualizarEstado(
      pedido,
      'Confirmado'
    );
  }

  async marcarEnviado(pedido: Pedido): Promise<void> {

    if (pedido.estado !== 'Confirmado') {
      return;
    }

    await this.actualizarEstado(
      pedido,
      'Enviado'
    );
  }

  async cancelarPedido(pedido: Pedido): Promise<void> {

    if (pedido.estado !== 'Pendiente') {
      return;
    }

    const confirmar = window.confirm(
      `¿Cancelar el pedido ${pedido.codigoPedido || pedido.id} y devolver sus productos al inventario?`
    );

    if (!confirmar) {
      return;
    }

    await this.actualizarEstado(
      pedido,
      'Cancelado'
    );
  }
}