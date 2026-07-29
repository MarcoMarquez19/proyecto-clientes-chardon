import { Controller, Get, Post, Body} from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosDto } from './dto/usuarios.dto';

@Controller('usuarios')
export class UsuariosController {
    constructor(
        private readonly usuariosService: UsuariosService
    ) {}

    @Get()
    getAll() {
        return this.usuariosService.getAll();
    }

    @Post()
    create(@Body() dto: UsuariosDto) {
        return this.usuariosService.create(dto);
    }
}
