import { Component } from '@angular/core';
import { FormularioProductoComponent } from "../../components/formulario-producto/formulario-producto.component";


@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormularioProductoComponent],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {

}
