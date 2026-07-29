import { Controller, Get, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsuarioComunDto } from './dto/usuarioComun.dto';
import { LoginUsuarioDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService
    ) {}

    @Get()
    getAll() {
        return this.authService.getAll();
    }

    @Post('nuevo')
    create(@Body() dto: UsuarioComunDto) {
        return this.authService.create(dto);
    }

    @Post('login')
    login(@Body() dto: LoginUsuarioDto) {
        return this.authService.login(dto);
    }
}
