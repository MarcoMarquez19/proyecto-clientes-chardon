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
    this.clientesService.createCliente(cliente).subscribe({
      next: () => this.router.navigate(['/listar']),
      error: (error) => console.log('Error al crear cliente:', error),
    });
  }
}
