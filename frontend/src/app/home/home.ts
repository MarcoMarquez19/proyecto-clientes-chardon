import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Menu } from '../menu/menu';
import { TokenService } from '../features/auth/token.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Menu],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  nombreUsuario = 'Usuario';
  rolPrincipal = 'usuario';

  constructor(private tokenService: TokenService) {}

  ngOnInit(): void {
    if (this.tokenService.isLoggedIn()) {
      this.nombreUsuario = this.tokenService.getNombreUsuario() || 'Usuario';
      this.rolPrincipal = this.tokenService.getRolPrincipal() || 'usuario';
    }
  }
}
