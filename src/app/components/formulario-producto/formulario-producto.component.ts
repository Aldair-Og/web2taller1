import { Component } from '@angular/core';
import { Producto, ProductosService } from '../../services/productos.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-formulario-producto',
  standalone: true,
  imports: [FormsModule,],
  templateUrl: './formulario-producto.component.html',
  styleUrls: ['./formulario-producto.component.css'],
  providers: [ProductosService]
})
export class FormularioProductoComponent {

  constructor(private servicioProductos: ProductosService) { }



  nombre: string = '';
  descripcion: string = '';
  precio: number | null = null;
  imagenUrl: string = '';

 

  guardarProducto(formulario: any) {
    if (!formulario.valid) {
      alert('Por favor, llene todos los campos requeridos.');
      return;
    }

    this.servicioProductos.postProducto(formulario.value).subscribe(() => {
      alert('¡Producto guardado correctamente!');
      window.location.reload();
    });
  }
}

