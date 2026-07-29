export class Cliente {
  id?: number;
  cedula: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono?: string;
  direccion?: string;
  fecha_nacimiento?: Date | string;
  activo?: boolean;
  fecha_creacion?: Date | string;
  fecha_modificacion?: Date | string;

  constructor(
    cedula: string = '',
    nombres: string = '',
    apellidos: string = '',
    email: string = '',
    telefono?: string,
    direccion?: string,
    fecha_nacimiento?: Date | string,
    activo?: boolean,
    id?: number,
    fecha_creacion?: Date | string,
    fecha_modificacion?: Date | string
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
    this.fecha_creacion = fecha_creacion;
    this.fecha_modificacion = fecha_modificacion;
  }
}
