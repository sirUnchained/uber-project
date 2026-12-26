import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UserEntity } from './entities/user.entity.js';
import { RefreshTokenEntity } from './entities/refresh-token.entity.js';
import { RoleEntity } from './entities/role.entity.js';
import { JwtStrategy } from './strategies/auth.strategy.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, RefreshTokenEntity, RoleEntity]),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow("JWT_ACCESS_SECRET"),
        signOptions: {
          expiresIn: configService.getOrThrow("JWT_ACCESS_EXPIRE")
        }
      })
    }),

    ConfigModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule { }
