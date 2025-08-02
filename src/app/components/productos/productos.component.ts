import { Component, OnInit } from '@angular/core';
import { ProductosService } from '../../services/productos.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css'],
  standalone: true,
  imports: [RouterLink,CommonModule, RouterModule ]
  
})
export class ProductosComponent implements OnInit {
  productos: any[] = [];

  constructor(private productosServicio: ProductosService) { }

  ngOnInit(): void {
    this.cargarProductos();
  }

   cargarProductos() {
    this.productosServicio.getProductos().subscribe(data => {
    
      this.productos = Object.keys(data).map(key => ({
        id: key,
        ...data[key]
      }));
    });
  }

  eliminarProducto(id: string) {
    this.productosServicio.deleteProducto(id).subscribe(() => {
      
      this.productos = this.productos.filter(prod => prod.id !== id);
    }, error => {
      console.error('Error al eliminar producto:', error);
    });
  }
}