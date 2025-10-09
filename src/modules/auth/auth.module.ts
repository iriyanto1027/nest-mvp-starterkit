import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { EmailAuthController } from './controllers/email-auth.controller';
import { AuthController } from './controllers/auth.controller';
import { EmailAuthService } from './services/email-auth.service';
import { GoogleAuthController } from './controllers/google-auth.controller';
import { GoogleAuthService } from './services/google-auth.service';

@Module({
  controllers: [AuthController, EmailAuthController, GoogleAuthController],
  providers: [AuthService, EmailAuthService, GoogleAuthService],
})
export class AuthModule {}
