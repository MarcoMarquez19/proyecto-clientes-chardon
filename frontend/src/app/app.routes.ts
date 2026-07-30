import { Routes } from '@angular/router';
import { loginGuard } from './features/auth/guards/login-guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/auth/components/login').then(m => m.Login),
        canActivate: [loginGuard]
    },
    {
        path: 'home',
        loadComponent: () => import('./home/home').then(m => m.Home)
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
        path: 'login', 
        loadComponent: () => import('./features/auth/components/login').then(m => m.Login),
        canActivate: [loginGuard]
    },
    {
        path: 'registrar', 
        loadComponent: () => import('./features/auth/components/register').then(m => m.Register),
        canActivate: [loginGuard]
    },
    {
        path: 'menu',
        loadComponent: () => import('./menu/menu').then(m => m.Menu)
    },
    {
        path: '**', 
        redirectTo: ''
    }
];
