import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginUsuarioDto } from './login-usuario';
import { NuevoUsuarioDto } from './nuevo-usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
    private http = inject(HttpClient);
    private baseUrl = 'http://localhost:3050/auth';

    login(dto: LoginUsuarioDto): Observable<any> {
        return this.http.post<any>(`${this.baseUrl}/login`,dto);
    }

    registrar(dto: NuevoUsuarioDto): Observable<any> {
        return this.http.post<any>(`${this.baseUrl}/nuevo`,dto);
    }

}
