import { Component } from '@angular/core';
import { ProductosService } from '../../services/productos.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-actualizar-producto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './actualizar-producto.component.html',
  styleUrl: './actualizar-producto.component.css'
})
export class ActualizarProductoComponent {

  constructor(
    private productoServicio: ProductosService,
    private router: Router,
    private ruta: ActivatedRoute
  ) {}

  id: string = '';
  producto: any = { nombre: '', descripcion: '', precio: 0, imagenUrl: '' };

  ngOnInit(): void {
    this.ruta.params.subscribe(params => {
      this.id = params['id'];
      this.productoServicio.getProductoById(this.id).subscribe(producto => {
        this.producto = producto;
      });
    });
  }

  editarProducto(formulario: any): void {
    const productoActualizado = { ...formulario.value, id: this.id };
    this.productoServicio.putProducto(this.id, productoActualizado).subscribe(() => {
      this.router.navigate(['/productos']);
    });
  }
}
