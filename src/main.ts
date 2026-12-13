import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    exceptionFactory: (errors) => {
      const formatted: Record<string, string[]> = {};
      for (const error of errors) {
        formatted[error.property] = Object.values(error.constraints || {});
      }
      const { UnprocessableEntityException } = require('@nestjs/common');
      return new UnprocessableEntityException({
        message: 'Data yang dikirim tidak valid',
        errors: formatted,
      });
    },
  }));
  app.useGlobalFilters(new HttpExceptionFilter());
  await app.listen(Number(process.env.PORT) || 3000);
  console.log(`SiPustaka API running at http://localhost:${Number(process.env.PORT) || 3000}/api`);
}
bootstrap();
