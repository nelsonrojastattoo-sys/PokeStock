import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Categoria } from '../models/Categoria';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/categorias`;

  obtenerCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiUrl);
  }

  obtenerCategoria(id: string): Observable<Categoria> {
    return this.http.get<Categoria>(
      `${this.apiUrl}/${id}`
    );
  }

  crearCategoria(
    categoria: Omit<Categoria, 'id'>
  ): Observable<Categoria> {
    return this.http.post<Categoria>(
      this.apiUrl,
      categoria
    );
  }

  actualizarCategoria(
    categoria: Categoria
  ): Observable<Categoria> {
    return this.http.put<Categoria>(
      `${this.apiUrl}/${categoria.id}`,
      categoria
    );
  }

  eliminarCategoria(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}