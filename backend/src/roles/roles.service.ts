import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RolesEntity } from './roles.entity';
import { RolRepository } from './rol.repository';
import { RolDto } from './dto/roles.dto';


@Injectable()
export class RolesService {

    constructor(
        @InjectRepository(RolesEntity)
        private readonly rolesRepository: RolRepository,
    ) {}

    async getAll(): Promise<RolesEntity[]> {
        const roles = await this.rolesRepository.find();
        if (!roles || roles.length === 0) {
            throw new NotFoundException('No se encontraron roles en la base de datos.');
        }
        return roles;
    }

    async create(dto: RolDto): Promise<any>{
        const exists = await this.rolesRepository.findOne({ where: { rolNombre: dto.rolNombre } });
        if (exists) {
            throw new BadRequestException('El rol ya existe en la base de datos.');
        }
        await this.rolesRepository.save(dto);
        return { message: 'Rol creado exitosamente.' };
    }
}
