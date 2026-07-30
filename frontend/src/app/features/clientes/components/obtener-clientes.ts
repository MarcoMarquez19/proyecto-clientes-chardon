import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { Cliente } from '../cliente';
import { ClientesService } from '../clientes.service';
import { RouterLink } from '@angular/router';
import { Menu } from '../../../menu/menu';

@Component({
  selector: 'app-obtener-clientes',
  standalone: true,
  imports: [CommonModule, RouterLink, Menu],
  templateUrl: './obtener-clientes.html',
  styleUrl: './obtener-clientes.css',
})
export class ObtenerClientes implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private clientesService = inject(ClientesService);
  public clientes: Cliente[] = [];
  public clienteSeleccionado: Cliente | null = null;
  public paginaActual = 1;
  public elementosPorPagina = 5;

  ngOnInit() {
    this.cargarClientes();
  }

  get clientesPaginados(): Cliente[] {
    const inicio = (this.paginaActual - 1) * this.elementosPorPagina;
    return this.clientes.slice(inicio, inicio + this.elementosPorPagina);
  }

  get totalPaginas(): number {
    return Math.max(1, Math.ceil(this.clientes.length / this.elementosPorPagina));
  }

  get paginas(): number[] {
    return Array.from({ length: this.totalPaginas }, (_, index) => index + 1);
  }

  cargarClientes() {
    this.clientesService.getClientes().subscribe({
      next: (datos) => {
        this.clientes = datos;
        this.paginaActual = 1;
        this.clienteSeleccionado = null;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al tratar de cargar:', error);
      },
    });
  }

  cambiarPagina(pagina: number) {
    if (pagina >= 1 && pagina <= this.totalPaginas) {
      this.paginaActual = pagina;
    }
  }

  borrarCliente(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
      this.clientesService.deleteCliente(id).subscribe({
        next: () => {
          this.cargarClientes();
        },
        error: (error) => {
          alert(`Error al eliminar cliente: ${error.error.message}`);
        },
      });
    }
  }
}
