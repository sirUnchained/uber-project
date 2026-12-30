import { UserEntity } from "../entities/user.entity.js";

export interface TokenResponse {
    accessToken: string,
    refreshToken: string,
    user: UserEntity,
};

export interface IJwtPayload {
    sub: number,
    role?: string,
    iat: number,
    exp: number
}