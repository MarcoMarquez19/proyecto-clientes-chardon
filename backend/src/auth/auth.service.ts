import { Injectable,UnauthorizedException, NotFoundException, BadRequestException, InternalServerErrorException} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuariosEntity } from '../usuarios/usuarios.entity';
import { AuthRepository } from './auth.repository';
import { RolesEntity } from '../roles/roles.entity';
import { RolRepository } from '../roles/rol.repository';
import { RolNombre } from '../roles/rol.enum';
import { UsuarioComunDto } from './dto/usuarioComun.dto';
import { LoginUsuarioDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import * as bycrypt from 'bcrypt';


@Injectable()
export class AuthService {
    constructor(
            @InjectRepository(UsuariosEntity)
            private readonly authRepository: AuthRepository,
            @InjectRepository(RolesEntity)
            private readonly rolesRepository: RolRepository,
            private readonly jwtService: JwtService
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

    async login(dto: LoginUsuarioDto): Promise<any> {
        const { nombre_usuario, contraseña } = dto;
        const usuario = await this.authRepository.findOne({ where: [{ nombre_usuario: nombre_usuario } , {correo: nombre_usuario}] });
        if (!usuario) {
            throw new UnauthorizedException({ message: 'El usuario no existe en la base de datos.' });
        }
        const isPasswordValid = await bycrypt.compare(contraseña, usuario.contraseña);
        if (!isPasswordValid) {
            throw new UnauthorizedException({ message: 'La contraseña es incorrecta.' });
        }
        const payload = {
            id: usuario.id,
            nombre_usuario: usuario.nombre_usuario,
            correo: usuario.correo,
            roles_correspondientes: usuario.roles_correspondientes.map(rol => rol.rolNombre as RolNombre)
        }

        const token = await this.jwtService.sign(payload);
        return {token};
    }
}
