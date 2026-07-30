import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Cliente } from '../cliente';
import { ClientesService } from '../clientes.service';
import { FormularioCliente } from './formulario-cliente';
import { Menu } from '../../../menu/menu';

@Component({
  selector: 'app-editar-cliente',
  standalone: true,
  imports: [CommonModule, Menu, FormularioCliente],
  templateUrl: './editar-cliente.html',
  styleUrl: './editar-cliente.css',
})
export class EditarCliente implements OnInit {
  private clientesService = inject(ClientesService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  cliente?: Cliente;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!isNaN(id)) {
      this.getCliente(id);
    }
  }

  getCliente(id: number) {
      this.clientesService.getClienteById(id).subscribe({
      next: (cliente) => (
        this.cliente = cliente,
        this.cdr.detectChanges()
      ),
      error: (error) => console.error('Error al cargar cliente:', error),
    });
  }

  guardar(cliente: Cliente) {
    if (!this.cliente?.id) return;
    if (!confirm('¿Está seguro de que desea actualizar este cliente?')) {
      return;
    }
    this.clientesService.updateCliente(this.cliente.id, cliente).subscribe({
      next: () => this.router.navigate(['/listar']),
      error: (error) => alert(`Error al actualizar cliente: ${error.error.message}`),
    });
  }
}
