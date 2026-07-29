import { Repository } from 'typeorm';
import { UsuariosEntity } from '../usuarios/usuarios.entity';

export class AuthRepository extends Repository<UsuariosEntity> {}