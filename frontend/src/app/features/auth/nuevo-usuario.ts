
export class NuevoUsuarioDto {
    nombre: string;

    nombre_usuario: string;

    correo: string;

    contraseña: string;

    constructor(nombre: string, nombre_usuario: string, correo: string, contraseña: string) {
        this.nombre = nombre;
        this.nombre_usuario = nombre_usuario;
        this.correo = correo;
        this.contraseña = contraseña;
    }
}