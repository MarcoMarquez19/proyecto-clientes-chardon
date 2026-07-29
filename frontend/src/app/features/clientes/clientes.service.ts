import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ClientesService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3050/clientes';

  getClientes() {
    return this.http.get(`${this.baseUrl}`);
  }

  getClienteById(id: number) {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  createCliente(cliente: any) {
    return this.http.post(`${this.baseUrl}`, cliente);
  }

  updateCliente(id: number, cliente: any) {
    return this.http.put(`${this.baseUrl}/${id}`, cliente);
  }

  deleteCliente(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
