import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

import { CategoriaService } from '../../services/categoria';
import { Categoria } from '../../models/Categoria';

@Component({
  selector: 'app-admin-categorias',
  imports: [FormsModule, DatePipe],
  templateUrl: './admin-categorias.html',
  styleUrl: './admin-categorias.css'
})
export class AdminCategorias implements OnInit {

  private categoriaService = inject(CategoriaService);

  categorias = signal<Categoria[]>([]);
  cargando = signal(false);
  guardando = signal(false);

  error = signal('');
  mensaje = signal('');

  editando = signal(false);
  idEditando = '';

  nombre = '';
  descripcion = '';
  fechaLanzamiento = '';

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.cargando.set(true);
    this.error.set('');

    this.categoriaService.obtenerCategorias().subscribe({
      next: categorias => {
        this.categorias.set(categorias);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las categorías.');
        this.cargando.set(false);
      }
    });
  }

  guardarCategoria(): void {
    this.error.set('');
    this.mensaje.set('');

    if (!this.nombre.trim() || !this.fechaLanzamiento) {
      this.error.set('Complete los campos obligatorios.');
      return;
    }

    const fecha = new Date(`${this.fechaLanzamiento}T12:00:00`);

    if (Number.isNaN(fecha.getTime())) {
      this.error.set('La fecha no es válida.');
      return;
    }

    const datos = {
      nombre: this.nombre.trim(),
      descripcion: this.descripcion.trim(),
      fechaLanzamiento: fecha
    };

    this.guardando.set(true);

    const operacion = this.editando()
      ? this.categoriaService.actualizarCategoria({
          id: this.idEditando,
          ...datos
        })
      : this.categoriaService.crearCategoria(datos);

    operacion.subscribe({
      next: () => {
        this.guardando.set(false);

        this.mensaje.set(
          this.editando()
            ? 'Categoría actualizada correctamente.'
            : 'Categoría creada correctamente.'
        );

        this.limpiarFormulario();
        this.cargarCategorias();
      },
      error: (error: HttpErrorResponse) => {
        this.guardando.set(false);
        this.error.set(
          error.error?.mensaje ||
          'No se pudo guardar la categoría.'
        );
      }
    });
  }

  editarCategoria(categoria: Categoria): void {
    this.editando.set(true);
    this.idEditando = categoria.id;

    this.nombre = categoria.nombre;
    this.descripcion = categoria.descripcion || '';

    this.fechaLanzamiento = new Date(
      categoria.fechaLanzamiento
    ).toISOString().slice(0, 10);

    this.error.set('');
    this.mensaje.set('');
  }

  eliminarCategoria(categoria: Categoria): void {
    const confirmar = confirm(
      `¿Desea eliminar la categoría "${categoria.nombre}"?`
    );

    if (!confirmar) {
      return;
    }

    this.error.set('');
    this.mensaje.set('');

    this.categoriaService.eliminarCategoria(categoria.id).subscribe({
      next: () => {
        this.mensaje.set('Categoría eliminada correctamente.');
        this.cargarCategorias();
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(
          error.error?.mensaje ||
          'No se pudo eliminar la categoría.'
        );
      }
    });
  }

  limpiarFormulario(): void {
    this.editando.set(false);
    this.idEditando = '';

    this.nombre = '';
    this.descripcion = '';
    this.fechaLanzamiento = '';
  }

  cancelarEdicion(): void {
    this.limpiarFormulario();
    this.error.set('');
    this.mensaje.set('');
  }
}