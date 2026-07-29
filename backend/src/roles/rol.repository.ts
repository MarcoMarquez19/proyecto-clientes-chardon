import { Repository } from 'typeorm';
import { RolesEntity } from './roles.entity';

export class RolRepository extends Repository<RolesEntity> {}