import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactoService } from '../../services/contacto.service';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {

  nombre: string = '';
  email: string = '';
  mensaje: string = '';

  constructor(private contactoService: ContactoService) { }

  enviarMensaje(formulario: any) {
    if (formulario.invalid) {
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }

    alert('¡Mensaje enviado correctamente!');



    formulario.resetForm();
  }
}