import { Component } from '@angular/core';
import { BeneficiosComponent } from "../beneficios/beneficios.component";
import { SeccionComponent } from "../seccion/seccion.component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [BeneficiosComponent, SeccionComponent, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

}
