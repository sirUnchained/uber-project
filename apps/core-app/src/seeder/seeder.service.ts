import { Injectable, Logger, OnApplicationBootstrap } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { RoleEntity } from "../auth/entities/role.entity.js";
import { UserRoleEnum } from "../shared/enums/user-role.enum.js";

@Injectable()
export class SeederService implements OnApplicationBootstrap {
    private readonly logger = new Logger(SeederService.name);

    constructor(
        @InjectRepository(RoleEntity) private readonly roleRepo: Repository<RoleEntity>,
    ) { }

    async onApplicationBootstrap() {
        for (const roleName of Object.values(UserRoleEnum)) {
            const checkRole = await this.roleRepo.findOne({ where: { roleName } });
            if (!checkRole) {
                const newRole = this.roleRepo.create({ roleName });
                await this.roleRepo.save(newRole);
            }
        }

        this.logger.log("Seeder is getting started.");
    }
}