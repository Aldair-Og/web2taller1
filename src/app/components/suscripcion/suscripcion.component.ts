import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SuscripcionService, Suscripcion } from '../../services/suscripcion.service';

@Component({
  selector: 'app-suscripcion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './suscripcion.component.html',
  styleUrls: ['./suscripcion.component.css']
})
export class SuscripcionComponent {

  nombre: string = '';
  apellido: string = '';
  telefono: string = '';
  direccion: string = '';
  edad: number | null = null;

  constructor(private SuscripcionService: SuscripcionService) { }

  enviarSuscripcion(formulario: any) {
    if (formulario.invalid) {
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }

    const nuevaSuscripcion: Suscripcion = {
      nombre: this.nombre,
      apellido: this.apellido,
      telefono: this.telefono,
      direccion: this.direccion,
      edad: this.edad!
    };

    this.SuscripcionService.postSuscripcion(nuevaSuscripcion).subscribe({
      next: () => {
        alert('¡Suscripción enviada y guardada correctamente!');
        formulario.resetForm();
      },
      error: () => {
        alert('Ocurrió un error al guardar la suscripción.');
      }
    });
  }
}