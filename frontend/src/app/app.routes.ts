import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '', 
        loadComponent: () => import('./app').then(m => m.App)
    },
    {
        path: 'listar', 
        loadComponent: () => import('./features/clientes/components/obtener-clientes').then(m => m.ObtenerClientes)
    },
    {
        path: 'nuevo', 
        loadComponent: () => import('./features/clientes/components/nuevo-cliente').then(m => m.NuevoCliente)
    },
    {
        path: 'editar/:id', 
        loadComponent: () => import('./features/clientes/components/editar-cliente').then(m => m.EditarCliente)
    },
    {
        path: 'detalle/:id', 
        loadComponent: () => import('./features/clientes/components/detalle-cliente').then(m => m.DetalleCliente)
    },
    {
        path: '**', 
        redirectTo: ''
    }
];
