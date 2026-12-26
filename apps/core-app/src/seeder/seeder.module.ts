import { Module } from "@nestjs/common";
import { SeederService } from "./seeder.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RoleEntity } from "../auth/entities/role.entity.js";

@Module({
    imports: [TypeOrmModule.forFeature([RoleEntity])],
    providers: [SeederService]
})
export class SeederModule { }