import { Repository } from 'typeorm';
import { ClientesEntity } from './clientes.entity';

export class ClientesRepository extends Repository<ClientesEntity> {}