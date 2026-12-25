import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register-auth.dto.js';
import { LoginDto } from './dto/login-auth.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post()
  register(@Body() registerDto: RegisterDto) {
    return this.authService.registerNewUser(registerDto);
  }

  @Post()
  login(@Body() loginDto: LoginDto) {
    return this.authService.loginUser(loginDto);
  }
}
