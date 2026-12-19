import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { PedidoService } from '../../services/pedido';
import { Pedido, EstadoPedido } from '../../models/Pedido';

type FiltroPedido = 'Pendiente' | 'Enviado' | 'Todos';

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

  marcarEnviado(pedido: Pedido): void {

    if (pedido.estado !== 'Pendiente' || this.actualizandoId() !== null) {
      return;
    }

    this.actualizandoId.set(pedido.id);
    this.error.set('');

    const pedidoActualizado: Pedido = {
      ...pedido,
      estado: 'Enviado' as EstadoPedido
    };

    this.pedidoService.actualizarPedido(pedidoActualizado).subscribe({
      next: pedidoGuardado => {
        this.pedidos.update(pedidos =>
          pedidos.map(actual =>
            actual.id === pedidoGuardado.id
              ? pedidoGuardado
              : actual
          )
        );

        this.actualizandoId.set(null);
      },
      error: () => {
        this.error.set('No se pudo actualizar el estado del pedido.');
        this.actualizandoId.set(null);
      }
    });
  }
}