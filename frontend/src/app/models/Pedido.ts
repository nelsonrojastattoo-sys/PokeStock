import { Identificable } from './Identificable';

export type EstadoPedido =
  | 'Pendiente'
  | 'Confirmado'
  | 'Preparando'
  | 'Enviado'
  | 'Entregado'
  | 'Cancelado';

export interface DetallePedido {
  productoId: string;
  nombre: string;
  precio: number;
  cantidad: number;
  subtotal: number;
}

export interface Pedido extends Identificable {
  readonly id: string;
  codigoPedido?: string;
  cliente: string;
  whatsapp?: string;
  fecha: string;
  productos: DetallePedido[];
  total: number;
  estado: EstadoPedido;
  observaciones?: string;
}