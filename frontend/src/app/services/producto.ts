import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Producto as ProductoModel } from '../models/Producto';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/productos`;

  obtenerProductos(): Observable<ProductoModel[]> {
    return this.http.get<ProductoModel[]>(this.apiUrl);
  }

  obtenerProducto(id: string): Observable<ProductoModel> {
    return this.http.get<ProductoModel>(
      `${this.apiUrl}/${id}`
    );
  }

  crearProducto(producto: ProductoModel): Observable<ProductoModel> {
    return this.http.post<ProductoModel>(
      this.apiUrl,
      producto
    );
  }

  actualizarProducto(producto: ProductoModel): Observable<ProductoModel> {
    return this.http.put<ProductoModel>(
      `${this.apiUrl}/${producto.id}`,
      producto
    );
  }

  actualizarStock(
    id: string,
    nuevoStock: number
  ): Observable<ProductoModel> {
    return this.http.put<ProductoModel>(
      `${this.apiUrl}/${id}`,
      { stock: nuevoStock }
    );
  }

  eliminarProducto(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}