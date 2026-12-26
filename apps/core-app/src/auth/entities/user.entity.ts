import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";

import { RefreshTokenEntity } from "./refresh-token.entity.js";
import { RoleEntity } from "./role.entity.js";

@Entity("users")
export class UserEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: false, type: "varchar" })
    firstName: string;

    @Column({ nullable: false, type: "varchar" })
    lastName: string;

    @Column({ unique: true, nullable: false, type: "varchar" })
    phone: string;

    @Column({ unique: true, nullable: false, length: 10, type: "varchar" })
    nationalCode: string;

    @Column({ nullable: false, select: false })
    password: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => RefreshTokenEntity, tokens => tokens.user)
    refreshTokens: Relation<RefreshTokenEntity>

    @ManyToOne(() => RoleEntity, role => role.users)
    role: Relation<RoleEntity>
}
