import { NestFactory } from '@nestjs/core';
import { CoreAppModule } from './core-app.module.js';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(CoreAppModule, {
    transport: Transport.TCP,
    options: {
      host: "127.0.0.1",
      port: 3001
    },
  });
  await app.listen();
}
await bootstrap();
