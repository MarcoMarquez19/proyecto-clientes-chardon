import { Injectable, NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuariosEntity } from './usuarios.entity';
import { UsuariosRepository } from './usuarios.repository';
import { UsuariosDto } from './dto/usuarios.dto';
import { RolesEntity } from '../roles/roles.entity';
import { RolRepository } from '../roles/rol.repository';
import { RolNombre } from '../roles/rol.enum';

@Injectable()
export class UsuariosService {
    constructor(
        @InjectRepository(UsuariosEntity)
        private readonly usuariosRepository: UsuariosRepository,
        @InjectRepository(RolesEntity)
        private readonly rolesRepository: RolRepository
    ) {}

    async getAll(): Promise<UsuariosEntity[]> {
        const usuarios = await this.usuariosRepository.find();
        if (!usuarios || usuarios.length === 0) {
            throw new NotFoundException('No se encontraron usuarios en la base de datos.');
        }
        return usuarios;
    }

    async getById(id: number): Promise<UsuariosEntity> {
        const usuario = await this.usuariosRepository.findOne({ where: { id } });
        if (!usuario) {
            throw new NotFoundException({ message: 'No se encontró el usuario.' });
        }
        return usuario;
    }

    async create(usuario: UsuariosDto): Promise<any> {
        const { nombre, nombre_usuario, correo, contraseña } = usuario;
        const exist = await this.usuariosRepository.findOne({ where: [{ nombre_usuario: nombre_usuario }, { correo: correo }] });
        if (exist) {
            throw new BadRequestException({ message: 'El usuario ya existe en la base de datos.' });
        }
        const rolAdmin = await this.rolesRepository.findOne({ where: { rolNombre: RolNombre.ADMIN } });
        const rolUser = await this.rolesRepository.findOne({ where: { rolNombre: RolNombre.USER } });
        if (!rolAdmin || !rolUser) {
            throw new InternalServerErrorException({ message: 'Los roles no se encontraron en la base de datos.' });
        }

        const newUsuario = this.usuariosRepository.create({ nombre, nombre_usuario, correo, contraseña: contraseña, roles_correspondientes: [rolAdmin, rolUser] });
        await this.usuariosRepository.save(newUsuario);
        return { message: 'Admin creado exitosamente.' };
    }
}
