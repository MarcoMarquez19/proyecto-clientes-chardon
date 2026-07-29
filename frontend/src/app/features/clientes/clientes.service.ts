import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente } from './cliente';


@Injectable({
  providedIn: 'root',
})
export class ClientesService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3050/clientes';

  public getClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.baseUrl}`);
  }

  public getClienteById(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.baseUrl}/${id}`);
  }

  public createCliente(cliente: Cliente): Observable<any> {
    return this.http.post<Cliente>(`${this.baseUrl}`, cliente);
  }

  public updateCliente(id: number, cliente: Cliente): Observable<any> {
    return this.http.put<Cliente>(`${this.baseUrl}/${id}`, cliente);
  }

  public deleteCliente(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
