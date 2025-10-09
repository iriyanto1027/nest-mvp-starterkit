import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { JwtAuthGuard, RefreshAuthGuard } from '@core/guards';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: any) {
    return { message: 'This is a protected route', reqUser: req.user };
  }

  @Get('refresh')
  @UseGuards(RefreshAuthGuard)
  refresh() {
    return { message: 'Token refreshed successfully' };
  }

  @Get('logout')
  @UseGuards(JwtAuthGuard)
  logout() {
    return { message: 'Logged out successfully' };
  }
}
