import path from 'path';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { CoreAppController } from './core-app.controller.js';
import { CoreAppService } from './core-app.service.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: path.join(process.cwd(), 'apps', 'core-app', '.env')
    }),
    AuthModule
  ],
  controllers: [CoreAppController],
  providers: [CoreAppService],
})
export class CoreAppModule { }
