import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import path from "node:path";
import { RoleEntity } from "../auth/entities/role.entity.js";
import { RefreshTokenEntity } from "../auth/entities/refresh-token.entity.js";
import { UserEntity } from "../auth/entities/user.entity.js";

export const databaseConfigs = TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
        /*
        * Mysql2 needs a `serverPublicKey` which you can find it using command below in database:
        * > SHOW STATUS LIKE 'Caching_sha2_password_rsa_public_key';
        * This key must be in PEM format which means it must break in each 64 characters and 
        * is should include *-----BEGIN PUBLIC KEY-----* in the begining and *-----END PUBLIC KEY-----* at the end.
        */
        const rawKey = configService.getOrThrow("CORE_SERVICE_DATABASE_PUBLIC_KEY");

        const pemKey = [
            "-----BEGIN PUBLIC KEY-----",
            ...rawKey.match(/.{1,64}/g)!,
            "-----END PUBLIC KEY-----",
        ].join("\n");

        return {
            type: "mysql",
            host: configService.getOrThrow("CORE_SERVICE_DATABASE_HOST"),
            port: parseInt(configService.getOrThrow("CORE_SERVICE_DATABASE_PORT")),
            password: configService.getOrThrow("CORE_SERVICE_DATABASE_PASSWORD"),
            username: configService.getOrThrow("CORE_SERVICE_DATABASE_USER"),
            database: configService.getOrThrow("CORE_SERVICE_DATABASE_NAME"),
            poolSize: parseInt(configService.getOrThrow("CORE_SERVICE_DATABASE_POOL_SIZE")),
            logging: configService.getOrThrow("IS_DEVELOPMENT") == "true",
            synchronize: configService.getOrThrow("CORE_SERVICE_DATABASE_SYNCHRONIZE") == "true",
            entities: [UserEntity, RefreshTokenEntity, RoleEntity],
            extra: {
                serverPublicKey: pemKey,
            },
        }
    }
});