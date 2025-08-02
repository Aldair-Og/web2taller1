import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Suscripcion {
  nombre: string;
  apellido: string;
  telefono: string;
  direccion: string;
  edad: number;
}

@Injectable({
  providedIn: 'root'
})
export class SuscripcionService {

  private API_URL = 'https://web2-33407-default-rtdb.firebaseio.com';

  constructor(private http: HttpClient) {}

  postSuscripcion(data: Suscripcion): Observable<any> {
    return this.http.post(`${this.API_URL}/suscripciones.json`, data);
  }

  getSuscripciones(): Observable<{ [key: string]: Suscripcion }> {
    return this.http.get<{ [key: string]: Suscripcion }>(`${this.API_URL}/suscripciones.json`);
  }
}
