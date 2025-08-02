import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Producto {
  id?: string;
  nombre: string;
  descripcion: string;
  precio: number;
  
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private API_PRODUCTOS = 'https://web2-33407-default-rtdb.firebaseio.com';

  constructor(private http: HttpClient) { }

  getProductos(): Observable<any> {
    return this.http.get(`${this.API_PRODUCTOS}/productos.json`);
  }

  postProducto(producto: Producto): Observable<any> {
    return this.http.post(`${this.API_PRODUCTOS}/productos.json`, producto);
  }

  getProductoById(id: string): Observable<any> {
    return this.http.get(`${this.API_PRODUCTOS}/productos/${id}.json`);
  }

  deleteProducto(id: string): Observable<any> {
    return this.http.delete(`${this.API_PRODUCTOS}/productos/${id}.json`);
  }

  putProducto(id: string, producto: Producto): Observable<any> {
    return this.http.put(`${this.API_PRODUCTOS}/productos/${id}.json`, producto);
  }
}
