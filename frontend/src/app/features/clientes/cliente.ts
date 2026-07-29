export class Cliente {
  id?: number;
  cedula: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono?: string;
  direccion?: string;
  fecha_nacimiento?: Date;
  activo?: boolean;

  constructor(
    cedula: string = '',
    nombres: string = '',
    apellidos: string = '',
    email: string = '',
    telefono?: string,
    direccion?: string,
    fecha_nacimiento?: Date,
    activo?: boolean,
    id?: number
  ) {
    this.id = id;
    this.cedula = cedula;
    this.nombres = nombres;
    this.apellidos = apellidos;
    this.email = email;
    this.telefono = telefono;
    this.direccion = direccion;
    this.fecha_nacimiento = fecha_nacimiento;
    this.activo = activo;
  }
}
