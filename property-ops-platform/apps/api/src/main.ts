import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';

function assertRequiredConfig(configService: ConfigService) {
  const databaseUrl = configService.get<string>('DATABASE_URL');
  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to start the API');
  }

  const jwtSecret = configService.get<string>('JWT_SECRET');
  if (!jwtSecret) {
    throw new Error('JWT_SECRET is required to start the API');
  }
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  assertRequiredConfig(configService);

  app.enableCors({ origin: true, credentials: true });
  app.use(helmet());
  app.setGlobalPrefix('api');

  const port = configService.get<number>('PORT', 4000);
  await app.listen(port);
  console.log(`API listening on port ${port}`);
}

bootstrap();
