import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { EmailAuthService } from '../services/email-auth.service';
import { RegisterDto } from '../dto/email/register.dto';
import { JwtAuthGuard } from '@core/guards';
import { LoginDto } from '../dto/email/login.dto';

@Controller('auth/email')
export class EmailAuthController {
  constructor(private readonly emailAuthService: EmailAuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.emailAuthService.register(registerDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.emailAuthService.login(loginDto);
  }

  @Post('verify')
  async verify() {
    return {
      message: 'Email verification endpoint',
    };
  }

  @Post('request-reset')
  @UseGuards(JwtAuthGuard)
  async requestReset() {
    return {
      message: 'Email password reset request endpoint',
    };
  }

  @Post('reset-password')
  @UseGuards(JwtAuthGuard)
  async resetPassword() {
    return {
      message: 'Email password reset endpoint',
    };
  }
}
