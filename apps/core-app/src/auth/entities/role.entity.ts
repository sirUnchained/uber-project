import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from 'typeorm';

import { UserRoleEnum } from "../../shared/enums/user-role.enum.js"
import { UserEntity } from "./user.entity.js";

@Entity("roles")
export class RoleEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true, enum: UserRoleEnum, type: "enum" })
    roleName: UserRoleEnum;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => UserEntity, user => user.role, { onDelete: "CASCADE" })
    users: Relation<UserEntity>
}