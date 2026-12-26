import { NestFactory } from '@nestjs/core';
import { CoreAppModule } from './core-app.module.js';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  let host = "127.0.0.1";
  let port = 3001;

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(CoreAppModule, {
    transport: Transport.TCP,
    options: {
      host: host,
      port: port
    },
  });

  await app.listen();
  Logger.log(`Core app started on ${host}:${port}`);
}
await bootstrap();
