import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Menu } from '../../../menu/menu';
import { AuthService } from '../auth.service';
import { NuevoUsuarioDto } from '../nuevo-usuario';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, Menu, RouterLink, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  registerForm: FormGroup;

  constructor(
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.registerForm = this.fb.group({
      nombres: ['', [Validators.required, Validators.minLength(3)]],
      nombre_usuario: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      contraseña: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {}

  onRegister(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { nombres, nombre_usuario, correo, contraseña } = this.registerForm.value;
    const usuario = new NuevoUsuarioDto(nombres, nombre_usuario, correo, contraseña);

    this.authService.registrar(usuario).subscribe({
      next: (response) => {
        if (response?.message) {
          this.router.navigate(['/login']);
        } else {
          alert('No se pudo crear el usuario.');
        }
      },
      error: (err) => {
        alert(`Error al registrar usuario: ${err.error.message}`);
      },
    });
  }
}
