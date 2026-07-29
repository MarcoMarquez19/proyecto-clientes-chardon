import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { ClientesDto } from './dto/clientes.dto';

@Controller('clientes')
export class ClientesController {

    constructor(private readonly clientesService: ClientesService) {}

    @Get()
    async getClientes() {
        return await this.clientesService.getClientes();
    }

    @Get(':id')
    async getClienteById(@Param('id', ParseIntPipe) id: number) {
        return await this.clientesService.getClienteById(id);
    }

    @Post()
    async createCliente(@Body() cliente: ClientesDto) {
        return await this.clientesService.createCliente(cliente);
    }

    @Put(':id')
    async updateCliente(@Param('id', ParseIntPipe) id: number, @Body() cliente: ClientesDto) {
        return await this.clientesService.updateCliente(id, cliente);
    }

    @Delete(':id')
    async deleteCliente(@Param('id', ParseIntPipe) id: number) {
        return await this.clientesService.deleteCliente(id);
    }
}
