import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ThrottlerGuard } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  constructor(private readonly authServa: AuthService) {}

  @UseGuards(ThrottlerGuard)
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authServa.loginho(loginDto);
  }
}
