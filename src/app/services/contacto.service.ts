import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Contacto {
  name: string;
  email: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactoService {

  private API_CONTACTO = 'https://web2-33407-default-rtdb.firebaseio.com';

  constructor(private http: HttpClient) { }

  postContacto(data: Contacto): Observable<any> {
    return this.http.post(`${this.API_CONTACTO}/contacto.json`, data);
  }

  getContactos(): Observable<{ [key: string]: Contacto }> {
    return this.http.get<{ [key: string]: Contacto }>(`${this.API_CONTACTO}/contacto.json`);
  }
}
