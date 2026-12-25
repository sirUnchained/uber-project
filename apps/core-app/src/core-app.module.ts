import { Module } from '@nestjs/common';
import { CoreAppController } from './core-app.controller.js';
import { CoreAppService } from './core-app.service.js';

@Module({
  imports: [],
  controllers: [CoreAppController],
  providers: [CoreAppService],
})
export class CoreAppModule {}
