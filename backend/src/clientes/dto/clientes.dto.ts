import { Transform, Type } from 'class-transformer';
import {
	IsBoolean,
	IsDate,
	IsEmail,
	IsNotEmpty,
	IsOptional,
	IsString,
	Length,
	MaxLength,
} from 'class-validator';

const trimString = ({ value }: { value: unknown }) =>
	typeof value === 'string' ? value.trim() : value;

const trimOptionalString = ({ value }: { value: unknown }) => {
	if (typeof value !== 'string') {
		return value;
	}

	const trimmed = value.trim();
	return trimmed === '' ? undefined : trimmed;
};

export class ClientesDto {
	@Transform(trimString)
	@IsString({ message: 'La cédula debe ser una cadena de texto.' })
	@IsNotEmpty({ message: 'La cédula es obligatoria.' })
	@Length(1, 13, { message: 'La cédula o RUC no puede superar los 13 caracteres.' })
	cedula!: string;

	@Transform(trimString)
	@IsString({ message: 'Los nombres deben ser una cadena de texto.' })
	@IsNotEmpty({ message: 'Los nombres son obligatorios.' })
	@MaxLength(100, { message: 'Los nombres no pueden superar los 100 caracteres.' })
	nombres!: string;

	@Transform(trimString)
	@IsString({ message: 'Los apellidos deben ser una cadena de texto.' })
	@IsNotEmpty({ message: 'Los apellidos son obligatorios.' })
	@MaxLength(100, { message: 'Los apellidos no pueden superar los 100 caracteres.' })
	apellidos!: string;

	@Transform(trimString)
	@IsEmail({}, { message: 'El email debe tener un formato válido.' })
	@IsNotEmpty({ message: 'El email es obligatorio.' })
	@MaxLength(150, { message: 'El email no puede superar los 150 caracteres.' })
	email!: string;

	@Transform(trimOptionalString)
	@IsOptional()
	@IsString({ message: 'El teléfono debe ser una cadena de texto.' })
	@MaxLength(15, { message: 'El teléfono no puede superar los 15 caracteres.' })
	telefono?: string;

	@Transform(trimOptionalString)
	@IsOptional()
	@IsString({ message: 'La dirección debe ser una cadena de texto.' })
	@MaxLength(250, { message: 'La dirección no puede superar los 250 caracteres.' })
	direccion?: string;

	@IsOptional()
    @Type(() => Date)
	@IsDate({ message: 'La fecha de nacimiento debe ser una fecha válida.' })
	fecha_nacimiento?: Date;

	@IsOptional()
	@IsBoolean({ message: 'El campo activo debe ser verdadero o falso.' })
	activo?: boolean;
}