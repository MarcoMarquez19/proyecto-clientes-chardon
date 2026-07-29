import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Menu } from '../../../menu/menu';
import { LoginUsuarioDto } from '../login-usuario';
import { AuthService } from '../auth.service';
import { TokenService } from '../token.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, Menu, RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  loginForm: FormGroup;

  constructor(
    private authService: AuthService,
    private router: Router,
    private tokenService: TokenService,
    private fb: FormBuilder
  ) {
    this.loginForm = this.fb.group({
      nombre_usuario: ['', [Validators.required, Validators.minLength(3)]],
      contraseña: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void { }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { nombre_usuario, contraseña } = this.loginForm.value;
    const usuario = new LoginUsuarioDto(nombre_usuario, contraseña);

    this.authService.login(usuario).subscribe({
      next: (response) => {
        if (!response.token) {
          alert(`Error al iniciar sesión: ${response.response.message}`);
        } else {
          this.tokenService.setToken(response.token);
          this.router.navigate(['/']);
        }
      },
      error: (err) => {
        alert(`Error al iniciar sesión: ${err.error.message}`);
      },
    });
  }
}
