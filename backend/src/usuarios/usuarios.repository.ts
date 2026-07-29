import { Repository } from 'typeorm';
import { UsuariosEntity } from './usuarios.entity';

export class UsuariosRepository extends Repository<UsuariosEntity> {}