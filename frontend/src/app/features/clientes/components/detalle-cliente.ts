import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Cliente } from '../cliente';
import { ClientesService } from '../clientes.service';
import { Menu } from '../../../menu/menu';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';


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

  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);

  cliente?: Cliente;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (isPlatformBrowser(this.platformId)) {
      this.clientesService.getClienteById(id).subscribe({
        next: (cliente) => {
          // 1. Envolvemos la asignación en un setTimeout vacío
          setTimeout(() => {
            this.cliente = cliente;
            this.cdr.detectChanges(); // 2. Ahora es 100% seguro forzar el renderizado
          });
        },
        error: (error) => {
          alert(`Error al cargar cliente: ${error.error.message}`);
        },
      });
    }
  }

  formatearFecha(fecha?: Date | string): string {
    if (!fecha) return 'No registrado';
    const valor = new Date(fecha);
    return Number.isNaN(valor.getTime()) ? 'No registrado' : valor.toLocaleString('es-EC');
  }
}
