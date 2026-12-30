import { HttpException, Inject, Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { RegisterDto } from './dto/register-auth.dto.js';
import { LoginDto } from './dto/login-auth.dto.js';
import { rcpToHttpException } from '../shared/util-functions.js';
import { GetMeDto } from './dto/me.dto.js';

@Injectable()
export class AuthService {
  private logger = new Logger(AuthService.name);

  constructor(
    @Inject("CORE_SERVICE") private coreClient: ClientProxy
  ) { }

  async registerNewUser(registerDto: RegisterDto) {
    try {
      return await firstValueFrom(this.coreClient.send("auth.register", registerDto));
    } catch (error) {
      const httpException = rcpToHttpException(error);
      if (httpException) throw httpException;

      this.logger.error(error);
      throw new InternalServerErrorException("Somthing went wrong.");
    }
  }

  async loginUser(loginDto: LoginDto) {
    try {
      return await firstValueFrom(this.coreClient.send("auth.login", loginDto));
    } catch (error) {
      const httpException = rcpToHttpException(error);
      if (httpException) throw httpException;

      this.logger.error(error);
      throw new InternalServerErrorException("Somthing went wrong.");
    }
  }

  async getMe(getmeDto: GetMeDto) {
    try {
      return await firstValueFrom(this.coreClient.send("auth.me", getmeDto));
    } catch (error) {
      const httpException = rcpToHttpException(error);
      if (httpException) throw httpException;

      this.logger.error(error);
      throw new InternalServerErrorException("Somthing went wrong.");
    }
  }
}
