import { Inject, Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { RegisterDto } from './dto/register-auth.dto.js';
import { LoginDto } from './dto/login-auth.dto.js';
import { ClientProxy, ClientsModule } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  private logger = new Logger(AuthService.name);

  constructor(
    @Inject("CORE_SERVICE") private coreClient: ClientProxy
  ) { }

  registerNewUser(registerDto: RegisterDto) {
    try {
      return firstValueFrom(this.coreClient.send("auth.register", registerDto));
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException("Somthing went wrong.");
    }
  }

  loginUser(loginDto: LoginDto) {
    try {
      return firstValueFrom(this.coreClient.send("auth.login", loginDto));

    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException("Somthing went wrong.");
    }
  }
}
