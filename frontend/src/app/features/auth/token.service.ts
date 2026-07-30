import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TokenService {

  constructor() { }

  getNombreUsuario(): string | null {
    if (!this.isLoggedIn()) {
      return null;
    }
    const token = this.getToken();

    const payload = token?.split('.')[1];
    if (payload) {
      try {
        const decoded = JSON.parse(atob(payload));
        return decoded.nombre_usuario;
      } catch (error) {
        console.error('No se pudo decodificar el token', error);
      }
    }

    return null;
  }

  getRolPrincipal(): string | null {
    if (!this.isLoggedIn()) {
      return null;
    }

    const token = this.getToken();
    const payload = token?.split('.')[1];

    if (payload) {
      try {
        const decoded = JSON.parse(atob(payload));
        return decoded.roles_correspondientes?.[0] || null;
      } catch (error) {
        console.error('No se pudo decodificar el token', error);
      }
    }

    return null;
  }

  isLoggedIn(): boolean {
    if (this.getToken()) {
      return true;
    }
    return false;
  }

  setToken(token: string) {
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      window.localStorage.setItem('token', token);
    }
  }

  getToken(): string | null {
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
      return null;
    }

    return window.localStorage.getItem('token');
  }

  logout() {
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      window.localStorage.removeItem('token');
    }
  }
}
