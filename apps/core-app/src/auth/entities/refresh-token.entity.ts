import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";

import { UserEntity } from "./user.entity.js";

@Index(["user", "revokedAt"])
@Entity("refresh_tokens")
export class RefreshTokenEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true, type: "varchar", length: 512 })
    refreshToken: string;

    @CreateDateColumn()
    createdAt: Date;

    @Column({ type: "timestamp", nullable: true })
    revokedAt: Date | null;

    @ManyToOne(() => UserEntity, user => user.refreshTokens, { onDelete: "CASCADE" })
    user: Relation<UserEntity>
}