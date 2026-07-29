import { Injectable, NotFoundException, BadRequestException, InternalServerErrorException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuariosEntity } from '../usuarios/usuarios.entity';
import { AuthRepository } from './auth.repository';
import { RolesEntity } from '../roles/roles.entity';
import { RolRepository } from '../roles/rol.repository';
import { RolNombre } from '../roles/rol.enum';
import { UsuarioComunDto } from './dto/usuarioComun.dto';


@Injectable()
export class AuthService {
    constructor(
            @InjectRepository(UsuariosEntity)
            private readonly authRepository: AuthRepository,
            @InjectRepository(RolesEntity)
            private readonly rolesRepository: RolRepository
        ) {}

    async getAll(): Promise<UsuariosEntity[]> {
        const usuarios = await this.authRepository.find();
        if (!usuarios || usuarios.length === 0) {
            throw new NotFoundException('No se encontraron usuarios en la base de datos.');
        }
        return usuarios;
    }

    async create(usuario: UsuarioComunDto): Promise<any> {
        const { nombre, nombre_usuario, correo, contraseña } = usuario;
        const exist = await this.authRepository.findOne({ where: [{ nombre_usuario: nombre_usuario }, { correo: correo }] });
        if (exist) {
            throw new BadRequestException({ message: 'El usuario ya existe en la base de datos.' });
        }
        const rolUser = await this.rolesRepository.findOne({ where: { rolNombre: RolNombre.USER } });
        if (!rolUser) {
            throw new InternalServerErrorException({ message: 'El rol user no se encontraron en la base de datos.' });
        }

        const newUsuario = this.authRepository.create({ nombre, nombre_usuario, correo, contraseña: contraseña, roles_correspondientes: [ rolUser] });
        await this.authRepository.save(newUsuario);
        return { message: 'Usuario creado exitosamente.' };
    }
}
