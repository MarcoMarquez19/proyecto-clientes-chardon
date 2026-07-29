import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {ClientesEntity} from './clientes.entity';
import { ClientesRepository } from './clientes.repository';
import { ClientesDto } from './dto/clientes.dto';


@Injectable()
export class ClientesService {
    constructor(
        @InjectRepository(ClientesEntity) 
        private ClientesRepository: ClientesRepository
    ){}

    async getClientes(): Promise<ClientesEntity[]> {
        const clientes = await this.ClientesRepository.find();
        if (!clientes) {
            throw new NotFoundException({message: 'No se encontraron clientes.'});
        }
        return clientes;
    }

    async getClienteById(id: number): Promise<ClientesEntity> {
        const cliente = await this.ClientesRepository.findOne({where: {id}});
        if (!cliente) {
            throw new NotFoundException({message: 'No se encontró el cliente.'});
        }
        return cliente;
    }

    async createCliente(cliente: ClientesDto): Promise<any> {
        const newCliente = this.ClientesRepository.create(cliente);
        await this.ClientesRepository.save(newCliente);
        return {message: 'Cliente creado exitosamente.', cliente: newCliente};
    }

    async updateCliente(id: number, cliente: ClientesDto): Promise<any> {
        const existingCliente = await this.ClientesRepository.findOne({where: {id}});
        if (!existingCliente) {
            throw new NotFoundException({message: 'No se encontró el cliente.'});
        }
        cliente.cedula? existingCliente.cedula = cliente.cedula: existingCliente.cedula = existingCliente.cedula;
        cliente.nombres? existingCliente.nombres = cliente.nombres: existingCliente.nombres = existingCliente.nombres;
        cliente.apellidos? existingCliente.apellidos = cliente.apellidos: existingCliente.apellidos = existingCliente.apellidos;
        cliente.email? existingCliente.email = cliente.email: existingCliente.email = existingCliente.email;
        cliente.telefono? existingCliente.telefono = cliente.telefono: existingCliente.telefono = existingCliente.telefono;
        cliente.direccion? existingCliente.direccion = cliente.direccion: existingCliente.direccion = existingCliente.direccion;
        cliente.fecha_nacimiento? existingCliente.fecha_nacimiento = cliente.fecha_nacimiento: existingCliente.fecha_nacimiento = existingCliente.fecha_nacimiento;
        existingCliente.activo = cliente.activo !== undefined ? cliente.activo : existingCliente.activo;
        // No permitimos que el usuario pueda cambiar la fecha de modificación por el mismo, la establecemos automáticamente a la fecha actual
        existingCliente.fecha_modificacion = new Date();
        await this.ClientesRepository.save(existingCliente);
        return {message: 'Cliente actualizado exitosamente.'};
    }

    async deleteCliente(id: number): Promise<any> {
        const existingCliente = await this.ClientesRepository.findOne({where: {id}});
        if (!existingCliente || !existingCliente.activo) {
            throw new NotFoundException({message: 'No se encontró el cliente.'});
        }

        existingCliente.activo = false;
        existingCliente.fecha_modificacion = new Date();
        await this.ClientesRepository.save(existingCliente);
        return {message: 'Cliente eliminado exitosamente.'};
    }


}
