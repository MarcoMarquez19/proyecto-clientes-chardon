import { IsArray, IsEmail, IsNotEmpty, IsOptional, IsString, Length, Matches, MinLength } from 'class-validator';

export class UsuarioComunDto {
    @IsString({ message: 'El nombre debe ser texto.' })
    @IsOptional()
    @Length(2, 15, { message: 'El nombre debe tener entre 2 y 15 caracteres.' })
    nombre?: string;

    @IsString({ message: 'El nombre de usuario debe ser texto.' })
    @IsNotEmpty({ message: 'El nombre de usuario es obligatorio.' })
    @Length(4, 15, { message: 'El nombre de usuario debe tener entre 4 y 15 caracteres.' })
    nombre_usuario!: string;

    @IsEmail({}, { message: 'El correo debe tener un formato válido.' })
    @IsNotEmpty({ message: 'El correo es obligatorio.' })
    @Length(5, 100, { message: 'El correo debe tener entre 5 y 100 caracteres.' })
    correo!: string;

    @IsString({ message: 'La contraseña debe ser texto.' })
    @IsNotEmpty({ message: 'La contraseña es obligatoria.' })
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres.' })
    @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {message: 'La contraseña debe contener letras y números.'   })
    contraseña!: string;

}