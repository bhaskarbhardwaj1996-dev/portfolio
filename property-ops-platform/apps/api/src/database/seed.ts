import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SeedService } from './seed.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const seedService = app.get(SeedService);
  const result = await seedService.seed();
  console.log(JSON.stringify(result, null, 2));
  await app.close();
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
