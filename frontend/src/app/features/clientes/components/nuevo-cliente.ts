import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Cliente } from '../cliente';
import { ClientesService } from '../clientes.service';
import { FormularioCliente } from './formulario-cliente';
import { Menu } from '../../../menu/menu';

@Component({
  selector: 'app-nuevo-cliente',
  standalone: true,
  imports: [FormularioCliente, Menu],
  templateUrl: './nuevo-cliente.html',
  styleUrl: './nuevo-cliente.css',
})
export class NuevoCliente {
  private clientesService = inject(ClientesService);
  private router = inject(Router);

  guardar(cliente: Cliente) {
    // Agregar una confdirmacion de alert para que acepte guardar el cliente
    if (!confirm('¿Está seguro de que desea guardar este cliente?')) {
      return;
    }
    this.clientesService.createCliente(cliente).subscribe({
      next: () => this.router.navigate(['/listar']),
      error: (error) => alert(`Error al crear cliente: ${error.error.message}`),
    });
  }
}
