import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Libro } from '../../models/libro.model';

@Component({
  selector: 'app-libro-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './libro-lista.html',
  styleUrls: ['./libro-lista.css']
})
export class LibroListaComponent implements OnInit {
  
  libros: Libro[] = [];
  cargando = false;
  error = '';
  
  
  private apiUrl = 'http://localhost:8080/api/libros';
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cargarLibros();
  }

 

  cargarLibros(): void {
    this.cargando = true;
    this.error = '';
    
    this.http.get<Libro[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.libros = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los libros';
        console.error('Error:', err);
        this.cargando = false;
      }
    });
  }

  verDetalle(id: number): void {
    this.router.navigate(['/libro', id]);
  }

  editarLibro(id: number): void {
    this.router.navigate(['/libro/editar', id]);
  }

  eliminarLibro(id: number): void {
    if (!confirm('¿Estás seguro de eliminar este libro?')) {
      return;
    }

    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.cargarLibros(); // Recargar lista
      },
      error: (err) => {
        this.error = 'Error al eliminar el libro';
        console.error('Error:', err);
      }
    });
  }

  nuevoLibro(): void {
    this.router.navigate(['/libro/nuevo']);
  }
}