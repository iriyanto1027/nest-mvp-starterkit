import { Injectable } from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class GoogleAuthService {
  constructor(private readonly authService: AuthService) {}
}
