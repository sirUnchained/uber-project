import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register-auth.dto.js';
import { LoginDto } from './dto/login-auth.dto.js';
import { GetMeDto } from './dto/me.dto.js';

// api/v1/auth/
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  // POST api/v1/auth/register
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.registerNewUser(registerDto);
  }

  // POST api/v1/auth/login
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.loginUser(loginDto);
  }

  // POST api/v1/auth/get-me
  @Post('get-me')
  getMe(@Body() getmeDto: GetMeDto) {
    return this.authService.getMe(getmeDto);
  }
}
