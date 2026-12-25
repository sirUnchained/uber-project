import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register-auth.dto.js';
import { LoginDto } from './dto/login-auth.dto.js';

@Injectable()
export class AuthService {
  registerNewUser(registerDto: RegisterDto) {

  }

  loginUser(loginDto: LoginDto) { }
}
