import { ConfigService } from '@nestjs/config';
import { JWT_SECRET } from 'src/config/constants';
import { AuthRepository } from './../auth.repository';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuariosEntity } from '../../usuarios/usuarios.entity';
import { PayloadInterface } from '../payload.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

    constructor(
        @InjectRepository(UsuariosEntity)
        private readonly authRepository: AuthRepository,
        private readonly configService: ConfigService
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow(JWT_SECRET)
        });
    }

    async validate(payload: PayloadInterface) {
        const {id, nombre_usuario, correo, roles_correspondientes} = payload;
        const usuario = await this.authRepository.findOne({where: [ {nombre_usuario: nombre_usuario}, {correo: correo}]});
        if(!usuario) return new UnauthorizedException('Usuario no autorizado');
        return payload;
    }
}