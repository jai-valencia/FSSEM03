import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Libro } from '../../models/libro.model';

@Component({
  selector: 'app-libro-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './libro-detalle.html',
  styleUrls: ['./libro-detalle.css']
})
export class LibroDetalleComponent implements OnInit {
  
  libro?: Libro;
  cargando = false;
  error = '';
  
 
  private apiUrl = 'http://localhost:8080/api/libros';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarLibro(id);
  }

  cargarLibro(id: number): void {
    this.cargando = true;
    this.error = '';
    
    this.http.get<Libro>(`${this.apiUrl}/${id}`).subscribe({
      next: (data) => {
        this.libro = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar el libro';
        console.error('Error:', err);
        this.cargando = false;
      }
    });
  }

  volver(): void {
    this.router.navigate(['/libros']);
  }

  editar(): void {
    this.router.navigate(['/libro/editar', this.libro?.id]);
  }
}