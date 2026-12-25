import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register-auth.dto.js';
import { LoginDto } from './dto/login-auth.dto.js';

@Injectable()
export class AuthService {
  registerUser(registerDto: RegisterDto) {
    return 'This action adds a new auth';
  }

  loginUser(loginDto: LoginDto) {
    return 'This action adds a new auth';
  }
}
