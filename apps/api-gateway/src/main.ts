import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { ApiGatewayModule } from './api-gateway.module.js';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule);

  const configService = app.get(ConfigService);
  const host = configService.getOrThrow("API_GATEWAY_HOST");
  const port = configService.getOrThrow("API_GATEWAY_PORT");
  const is_development = configService.getOrThrow<string>("IS_DEVELOPMENT") == "true";

  app.setGlobalPrefix("/api/v1/");
  app.useGlobalPipes(new ValidationPipe());

  // if it is development then use swagger
  if (is_development) {
    const options = new DocumentBuilder()
      .setTitle("Uber - Micro Services Application")
      .setDescription("This is Api documentation for uber application - if you see this it means the project is in development mode.")
      .setVersion('1.0')
      .addBearerAuth()
      .build();

    let document = SwaggerModule.createDocument(app, options);

    SwaggerModule.setup("/swagger", app, document);
  }

  await app.listen(port);
  Logger.log(`Api gateway start on ${host}:${port}`)
}
await bootstrap();
