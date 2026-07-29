import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, UseGuards, UnauthorizedException } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { ClientesDto } from './dto/clientes.dto';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { RolesGuard } from '../guards/rol.guard';
import { GetPrincipal } from '../decorators/get-principal.decorator';
import { RolDecorator } from 'src/decorators/rol.decorator';
import { RolNombre } from '../roles/rol.enum';

@Controller('clientes')
export class ClientesController {

    constructor(private readonly clientesService: ClientesService) {}

    @RolDecorator(RolNombre.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get()
    async getClientes(@GetPrincipal() user: any) {
        return await this.clientesService.getClientes();
    }

    @RolDecorator(RolNombre.ADMIN, RolNombre.USER)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get(':id')
    async getClienteById(@Param('id', ParseIntPipe) id: number) {
        return await this.clientesService.getClienteById(id);
    }

    @RolDecorator(RolNombre.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Post()
    async createCliente(@Body() cliente: ClientesDto) {
        return await this.clientesService.createCliente(cliente);
    }

    @RolDecorator(RolNombre.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Put(':id')
    async updateCliente(@Param('id', ParseIntPipe) id: number, @Body() cliente: ClientesDto) {
        return await this.clientesService.updateCliente(id, cliente);
    }

    @RolDecorator(RolNombre.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Delete(':id')
    async deleteCliente(@Param('id', ParseIntPipe) id: number) {
        return await this.clientesService.deleteCliente(id);
    }
}
