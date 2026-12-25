import { NestFactory } from '@nestjs/core';
import { CoreAppModule } from './core-app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(CoreAppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
