import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Pedido } from '../models/Pedido';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/pedidos`;

  obtenerPedidos(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(this.apiUrl);
  }

  obtenerPedido(id: string): Observable<Pedido> {
    return this.http.get<Pedido>(
      `${this.apiUrl}/${id}`
    );
  }

  crearPedido(pedido: Pedido): Observable<Pedido> {
    return this.http.post<Pedido>(
      this.apiUrl,
      pedido
    );
  }

  actualizarPedido(pedido: Pedido): Observable<Pedido> {
    return this.http.patch<Pedido>(
      `${this.apiUrl}/${pedido.id}/estado`,
      { estado: pedido.estado }
    );
  }

  generarCodigoPedido(): Observable<string> {
    return this.obtenerPedidos().pipe(
      map(pedidos => {

        let mayorSecuencia = 0;

        for (const pedido of pedidos) {

          const codigo = pedido.codigoPedido;

          if (!codigo) {
            continue;
          }

          const coincidencia =
            /^Pedido-(\d{5})([A-Z]{3})$/.exec(codigo);

          if (!coincidencia) {
            continue;
          }

          const numero = Number(coincidencia[1]);
          const letras = coincidencia[2];

          if (numero < 1) {
            continue;
          }

          let valorLetras = 0;

          for (const letra of letras) {
            valorLetras =
              valorLetras * 26 +
              (letra.charCodeAt(0) - 65);
          }

          const secuencia =
            valorLetras * 99999 + numero;

          if (secuencia > mayorSecuencia) {
            mayorSecuencia = secuencia;
          }
        }

        const siguiente = mayorSecuencia + 1;

        const indiceLetras =
          Math.floor((siguiente - 1) / 99999);

        if (indiceLetras >= 26 ** 3) {
          throw new Error(
            'Se agotaron los códigos disponibles.'
          );
        }

        const numero =
          ((siguiente - 1) % 99999) + 1;

        let valor = indiceLetras;
        let letras = '';

        for (let i = 0; i < 3; i++) {
          letras =
            String.fromCharCode(65 + (valor % 26)) +
            letras;

          valor = Math.floor(valor / 26);
        }

        const numeroFormateado =
          String(numero).padStart(5, '0');

        return `Pedido-${numeroFormateado}${letras}`;
      })
    );
  }
}