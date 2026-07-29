import { SetMetadata } from '@nestjs/common';

export const RolDecorator = (...roles_correspondientes: string[]) => SetMetadata('roles_correspondientes', roles_correspondientes);