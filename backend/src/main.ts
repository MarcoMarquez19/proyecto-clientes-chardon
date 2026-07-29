import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { SERVER_PORT, FRONTEND_URL } from './config/constants';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  //config service para obtener la variable de entorno del puerto
  const configService = app.get(ConfigService);
  const port = Number(configService.get(SERVER_PORT)) || 3030;
  const frontendUrl = configService.get(FRONTEND_URL);
  app.enableCors({
    // Permitir al frontend conectarse
    origin: [frontendUrl], 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, 
  });
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
    }),
  );
  await app.listen(port);
}
bootstrap();
