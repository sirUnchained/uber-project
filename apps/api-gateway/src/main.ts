import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module.js';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule);

  const configService = app.get(ConfigService);
  const host = configService.getOrThrow("API_GATEWAY_HOST");
  const port = configService.getOrThrow("API_GATEWAY_PORT");

  app.setGlobalPrefix("/api/v1/");
  app.useGlobalPipes(new ValidationPipe());

  await app.listen(port);
  Logger.log(`Api gateway start on ${host}:${port}`)
}
await bootstrap();
