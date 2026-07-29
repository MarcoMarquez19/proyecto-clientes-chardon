import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Cliente } from '../cliente';
import { ClientesService } from '../clientes.service';
import { Menu } from '../../../menu/menu';

@Component({
  selector: 'app-detalle-cliente',
  standalone: true,
  imports: [CommonModule, Menu],
  templateUrl: './detalle-cliente.html',
  styleUrl: './detalle-cliente.css',
})
export class DetalleCliente implements OnInit {
  private clientesService = inject(ClientesService);
  private route = inject(ActivatedRoute);

  cliente?: Cliente;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.clientesService.getClienteById(id).subscribe({
      next: (cliente) => {
        this.cliente = cliente;
      },
      error: (error) => {
        console.error('Error al cargar el cliente:', error);
      },
    });
  }

  formatearFecha(fecha?: Date | string): string {
    if (!fecha) return 'No registrado';
    const valor = new Date(fecha);
    return Number.isNaN(valor.getTime()) ? 'No registrado' : valor.toLocaleString('es-EC');
  }
}
