import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, QueryFailedError, Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { v4 as uuidv4 } from 'uuid';
import * as bcrypt from 'bcrypt';

import { RegisterDto } from './dto/register-auth.dto.js';
import { LoginDto } from './dto/login-auth.dto.js';
import { UserEntity } from './entities/user.entity.js';
import { RefreshTokenEntity } from './entities/refresh-token.entity.js';
import { RoleEntity } from './entities/role.entity.js';
import { UserRoleEnum } from '../shared/enums/user-role.enum.js';
import { IJwtPayload, TokenResponse } from './types/token-response.type.js';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class AuthService {
  private logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(UserEntity) private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(RefreshTokenEntity) private readonly refreshTokenRepo: Repository<RefreshTokenEntity>,
    @InjectRepository(RoleEntity) private readonly roleRepo: Repository<RoleEntity>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) { }

  private isUniqueViolation(error: unknown): boolean {
    return (
      error instanceof QueryFailedError &&
      typeof error.driverError?.code === "string" &&
      ((error.driverError.code as string) === "23505" || (error.driverError.code as string) === "ER_DUP_ENTRY")
    );
  }

  private generateAccessRefreshTokens(accessTokenPayload: object, refreshTokenPayload: object) {
    // create access token
    const accessToken = this.jwtService.sign(accessTokenPayload, {
      secret: this.configService.get('JWT_ACCESS_SECRET'),
      expiresIn: this.configService.get('JWT_ACCESS_EXPIRE'),
    });

    // create refresh token
    const refreshToken = this.jwtService.sign(refreshTokenPayload, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRE'),
      jwtid: uuidv4(), // makes each refresh token unique 
    });

    return { accessToken, refreshToken };
  }

  private handleTokenError(error: unknown) {
    const errorName = (error as { name?: string } | null)?.name;

    if (errorName === 'TokenExpiredError') {
      this.logger.debug("Access token expired.");
      throw new RpcException({
        statusCode: 401,
        message: "Token has expired.",
        error: "Unauthorized",
      });
    }

    if (errorName === 'JsonWebTokenError') {
      this.logger.debug("Access token is malformed or invalid.");
      throw new RpcException({
        statusCode: 401,
        message: "Invalid or malformed token.",
        error: "Unauthorized",
      });
    }
  }

  async registerUser(registerDto: RegisterDto): Promise<TokenResponse> {
    const { firstName, lastName, phone, nationalCode, password } = registerDto;

    try {
      const userCount = await this.userRepo.count();
      const roleName = userCount === 0 ? UserRoleEnum.ADMIN : UserRoleEnum.USER;

      const role = await this.roleRepo.findOne({ where: { roleName } });
      if (!role) {
        throw new NotFoundException(`Role '${roleName}' not found.`);
      }

      // hash password and create new user
      const hashedPass = await bcrypt.hash(password, 10);
      const newUser = this.userRepo.create({ firstName, lastName, phone, nationalCode, password: hashedPass, role });
      await this.userRepo.save(newUser);

      // generate tokens
      Object.assign(newUser, { password: null }); // optional, just making sure

      const refreshTokenPayload = { sub: newUser.id, role: newUser.role };
      const accessTokenPayload = { sub: newUser.id };
      const { accessToken, refreshToken } = this.generateAccessRefreshTokens(accessTokenPayload, refreshTokenPayload);
      const newRefreshToken = this.refreshTokenRepo.create({ refreshToken });
      await this.refreshTokenRepo.save(newRefreshToken);

      return {
        accessToken,
        refreshToken,
        user: newUser
      };

    } catch (error) {
      if (this.isUniqueViolation(error)) {
        this.logger.debug("A new register stopped due to duplicated fields.");
        throw new RpcException({
          statusCode: 400,
          message: "A user with this mobile or national code already exists.",
          error: "Bad Request",
        });
      }

      if (error instanceof NotFoundException) {
        this.logger.debug(error);
        throw new RpcException({
          statusCode: 404,
          message: error.message,
          error: "Not Found",
        });
      }

      this.logger.error(error);
      throw new RpcException({
        statusCode: 500,
        message: "Something went wrong.",
        error: "Internal Server Error",
      });
    }
  }

  async loginUser(loginDto: LoginDto): Promise<TokenResponse> {
    const { password, phone } = loginDto;
    try {
      // get user (we used query builder because we disclude selecting password column before)
      const user = await this.userRepo.createQueryBuilder("users")
        .select("users")
        .addSelect("users.password") // this selects password
        .leftJoinAndSelect("users.role", "role") // load the user's role relation
        .where("users.phone = :phone", { phone })
        .getOne();
      if (!user) {
        throw new NotFoundException("No user found.");
      }

      // compare passwords
      const hashedPass = await bcrypt.compare(password, user.password);
      if (!hashedPass) {
        throw new BadRequestException("The password is not correct.");
      }

      // check if there is any activated refresh token for user and revoke it
      const activatedTokens: RefreshTokenEntity[] = await this.refreshTokenRepo.find({ where: { user: { id: user.id }, revokedAt: IsNull() } });
      for (const token of activatedTokens) {
        token.revokedAt = new Date();
      }
      await this.refreshTokenRepo.save(activatedTokens);

      // generate payloads and tokens
      const accessTokenPayload = { sub: user.id, role: user.role };
      const refreshTokenPayload = { sub: user.id };
      const { accessToken, refreshToken } = this.generateAccessRefreshTokens(accessTokenPayload, refreshTokenPayload);

      // save to database
      const newRefreshToken = this.refreshTokenRepo.create({ refreshToken: refreshToken, user: user });
      await this.refreshTokenRepo.save(newRefreshToken);

      Object.assign(user, { password: null });
      return { accessToken, refreshToken, user };
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.debug(error);
        throw new RpcException({
          statusCode: 404,
          message: error.message,
          error: "Not Found",
        });
      }

      if (error instanceof BadRequestException) {
        this.logger.debug(error);
        throw new RpcException({
          statusCode: 400,
          message: error.message,
          error: "Bad Request",
        });
      }

      this.logger.error(error);
      throw new RpcException({
        statusCode: 500,
        message: "Something went wrong.",
        error: "Internal Server Error",
      });
    }
  }

  async findUserById(userId: number): Promise<UserEntity | null> {
    try {
      return await this.userRepo.findOne({ where: { id: userId }, relations: { role: true } });
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.debug(error);
        throw new RpcException({
          statusCode: 404,
          message: error.message,
          error: "Not Found",
        });
      }

      this.logger.error(error);
      throw new RpcException({
        statusCode: 500,
        message: "Something went wrong.",
        error: "Internal Server Error",
      });
    }
  }

  async getMe(token: string): Promise<UserEntity> {
    try {
      const payload: IJwtPayload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get('JWT_ACCESS_SECRET'),
      });

      console.log(payload);

      const user = await this.userRepo.findOne({ where: { id: payload.sub }, relations: { role: true } });
      if (!user) {
        throw new NotFoundException("User not found");
      }

      return user;
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.debug(error);
        throw new RpcException({
          statusCode: 404,
          message: error.message,
          error: "Not Found",
        });
      }

      this.handleTokenError(error); // throws the 401 RpcException

      this.logger.error(error);
      throw new RpcException({
        statusCode: 500,
        message: "Something went wrong.",
        error: "Internal Server Error",
      });
    }
  }
}
