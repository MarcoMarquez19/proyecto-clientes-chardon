export class LoginUsuarioDto {

    nombre_usuario: string;

    contraseña: string;

    constructor(nombre_usuario: string, contraseña: string) {
        this.nombre_usuario = nombre_usuario;
        this.contraseña = contraseña;
    }
}