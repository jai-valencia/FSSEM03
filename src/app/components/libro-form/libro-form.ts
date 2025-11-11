import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Libro } from '../../models/libro.model';

@Component({
  selector: 'app-libro-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './libro-form.html',
  styleUrls: ['./libro-form.css']
})
export class LibroFormComponent implements OnInit {

  libroForm: FormGroup;
  esEdicion = false;
  libroId?: number;
  error = '';
  enviando = false;
  
 
  private apiUrl = 'http://localhost:8080/api/libros';
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Inicializar formulario
    this.libroForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.maxLength(200)]],
      autor: ['', [Validators.required, Validators.maxLength(100)]],
      anio: ['', [Validators.required, Validators.min(1000), Validators.max(new Date().getFullYear())]],
      genero: ['', [Validators.required, Validators.maxLength(50)]]
    });
  }

  ngOnInit(): void {
    this.libroId = Number(this.route.snapshot.paramMap.get('id'));
    
    if (this.libroId) {
      this.esEdicion = true;
      this.cargarLibro(this.libroId);
    }
  }

 

  cargarLibro(id: number): void {
    this.http.get<Libro>(`${this.apiUrl}/${id}`).subscribe({
      next: (libro) => {
        this.libroForm.patchValue(libro);
      },
      error: (err) => {
        this.error = 'Error al cargar el libro';
        console.error('Error:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.libroForm.invalid) {
      return;
    }

    this.enviando = true;
    this.error = '';
    const libro: Libro = this.libroForm.value;

    if (this.esEdicion && this.libroId) {
      
      this.http.put<Libro>(`${this.apiUrl}/${this.libroId}`, libro, this.httpOptions)
        .subscribe({
          next: () => {
            this.router.navigate(['/libros']);
          },
          error: (err) => {
            this.error = 'Error al actualizar el libro';
            console.error('Error:', err);
            this.enviando = false;
          }
        });
    } else {
    
      this.http.post<Libro>(this.apiUrl, libro, this.httpOptions)
        .subscribe({
          next: () => {
            this.router.navigate(['/libros']);
          },
          error: (err) => {
            this.error = 'Error al crear el libro';
            console.error('Error:', err);
            this.enviando = false;
          }
        });
    }
  }

  cancelar(): void {
    this.router.navigate(['/libros']);
  }
}