import { Component, signal, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClientesService } from './features/clientes/clientes.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit {
  private clientesService = inject(ClientesService);

  // Se ejecuta al cargar la página
  ngOnInit() {
    this.probarConexion();
  }

  probarConexion() {
    this.clientesService.getClientes().subscribe({
      next: (datos) => {
        console.log('Datos del backend:', datos);
      },
      error: (error) => {
        console.error('Hubo un error de conexión:', error);
      }
    });
  }
}
