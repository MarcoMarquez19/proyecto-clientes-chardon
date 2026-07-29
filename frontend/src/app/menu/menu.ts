import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TokenService } from '../features/auth/token.service';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit {

  isLogged?: boolean;
  constructor(
    private tokenService: TokenService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isLogged = this.tokenService.isLoggedIn();
  }

  cerrarSesion(): void {
    this.tokenService.logout();
    this.router.navigate(['/login']);
  }
}
