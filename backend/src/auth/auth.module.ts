import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthRepository } from './auth.repository';
import { UsuariosEntity } from '../usuarios/usuarios.entity';
import { RolesEntity } from '../roles/roles.entity';



@Module({
  imports: [TypeOrmModule.forFeature([UsuariosEntity, RolesEntity, AuthRepository])],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
