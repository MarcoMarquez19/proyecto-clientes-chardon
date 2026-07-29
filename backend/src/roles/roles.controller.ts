import { Controller, Post, Get, Body } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolDto } from './dto/roles.dto';

@Controller('roles')
export class RolesController {
    constructor(private readonly rolesService: RolesService) {}

    @Get()
    getAll() {
        return this.rolesService.getAll();
    }

    @Post()
    create(@Body() dto: RolDto) {
        return this.rolesService.create(dto);
    }
}
