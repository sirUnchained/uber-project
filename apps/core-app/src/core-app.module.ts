import path from 'path';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { CoreAppController } from './core-app.controller.js';
import { CoreAppService } from './core-app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { databaseConfigs } from './configurations/database.config.js';
import { SeederModule } from './seeder/seeder.module.js';

@Module({
  imports: [
    // configuration module
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: path.join(process.cwd(), 'apps', 'core-app', '.env')
    }),

    // database configuration
    databaseConfigs,

    // seeder module
    SeederModule,

    // Other modules inside app
    AuthModule
  ],
  controllers: [CoreAppController],
  providers: [CoreAppService],
})
export class CoreAppModule { }
