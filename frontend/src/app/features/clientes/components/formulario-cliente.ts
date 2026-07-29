import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cliente } from '../cliente';

@Component({
  selector: 'app-formulario-cliente',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-cliente.html',
  styleUrl: './formulario-cliente.css',
})
export class FormularioCliente implements OnChanges {
  @Input() cliente?: Cliente;
  @Input() modo: 'crear' | 'editar' = 'crear';
  @Output() submitCliente = new EventEmitter<Cliente>();

  private fb = inject(FormBuilder);
  form!: FormGroup;

  constructor() {
    this.form = this.fb.group({
      cedula: ['', [Validators.required, Validators.maxLength(13)]],
      nombres: ['', [Validators.required, Validators.maxLength(100)]],
      apellidos: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      telefono: ['', [Validators.maxLength(15)]],
      direccion: ['', [Validators.maxLength(250)]],
      fecha_nacimiento: [''],
      activo: [true],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cliente'] && this.cliente) {
      this.form.patchValue({
        cedula: this.cliente.cedula ?? '',
        nombres: this.cliente.nombres ?? '',
        apellidos: this.cliente.apellidos ?? '',
        email: this.cliente.email ?? '',
        telefono: this.cliente.telefono ?? '',
        direccion: this.cliente.direccion ?? '',
        fecha_nacimiento: this.cliente.fecha_nacimiento
          ? new Date(this.cliente.fecha_nacimiento).toISOString().split('T')[0]
          : '',
        activo: this.cliente.activo ?? true,
      });
    }
  }

  getError(controlName: string): string | null {
    const control = this.form.get(controlName);
    if (!control || !control.touched || !control.invalid) {
      return null;
    }

    if (control.hasError('required')) return 'Este campo es obligatorio.';
    if (control.hasError('email')) return 'Debe ser un email válido.';
    if (control.hasError('maxlength')) {
      const max = control.getError('maxlength').requiredLength;
      return `No puede superar ${max} caracteres.`;
    }

    return 'Valor inválido.';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const cliente: Cliente = {
      cedula: value.cedula?.trim(),
      nombres: value.nombres?.trim(),
      apellidos: value.apellidos?.trim(),
      email: value.email?.trim(),
      telefono: value.telefono?.trim() || undefined,
      direccion: value.direccion?.trim() || undefined,
      fecha_nacimiento: value.fecha_nacimiento ? new Date(`${value.fecha_nacimiento}T00:00:00`) : undefined,
      activo: value.activo,
    };

    this.submitCliente.emit(cliente);
  }
}
