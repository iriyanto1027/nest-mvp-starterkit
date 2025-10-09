import { Controller, Post } from '@nestjs/common';
import { GoogleAuthService } from '../services/google-auth.service';

@Controller('auth/google')
export class GoogleAuthController {
  constructor(private readonly googleAuthService: GoogleAuthService) {}

  @Post('login')
  async login() {
    return {
      message: 'Google login endpoint',
    };
  }

  @Post('link')
  async link() {
    return {
      message: 'Google account linking endpoint',
    };
  }
}
