import { IsNotEmpty, IsString, Length, Matches, MinLength } from 'class-validator';

export class LoginUsuarioDto {

    @IsString({ message: 'El nombre de usuario debe ser texto.' })
    @IsNotEmpty({ message: 'El nombre de usuario es obligatorio.' })
    @Length(4, 15, { message: 'El nombre de usuario debe tener entre 4 y 15 caracteres.' })
    nombre_usuario!: string;

    @IsString({ message: 'La contraseña debe ser texto.' })
    @IsNotEmpty({ message: 'La contraseña es obligatoria.' })
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres.' })
    @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {message: 'La contraseña debe contener letras y números.'   })
    contraseña!: string;

}