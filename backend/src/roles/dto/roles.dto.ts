import { IsEnum } from "class-validator";
import { RolNombre } from "../rol.enum";

export class RolDto{
    @IsEnum(RolNombre, { message: `El rol debe ser uno de los siguientes valores: ${Object.values(RolNombre).join(', ')}` })
    rolNombre: RolNombre;
}