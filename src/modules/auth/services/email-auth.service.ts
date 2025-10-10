import { BadRequestException, Injectable } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from '../dto/email/register.dto';
import { PrismaService } from '@lib/prisma/prisma.service';
import { AuthProvider } from 'generated/prisma';
import { argon2Util } from '@common';
import { LoginDto } from '../dto/email/login.dto';

@Injectable()
export class EmailAuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.prisma.identity.findFirst({
      where: {
        provider: AuthProvider.EMAIL,
        email: registerDto.email,
      },
      select: { id: true },
    });
    if (existingUser) throw new BadRequestException('Email already in use');

    // Hash password
    const passwordHash = await argon2Util.hash(registerDto.password);

    // Create user in the database
    const createdUser = await this.prisma.user.create({
      data: {
        name: registerDto.name,
        emailVerifiedAt: new Date(), // Before email verification implementation
        identities: {
          create: {
            provider: AuthProvider.EMAIL,
            email: registerDto.email,
            passwordHash,
          },
        },
      },
    });

    // Todo: Send verification email

    // Get Login tokens
    const { accessToken, refreshToken } = await this.authService.generateTokens(createdUser);

    return {
      message: 'User registered successfully. Please verify your email.',
      data: {
        accessToken,
        refreshToken,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const identity = await this.prisma.identity.findFirst({
      where: {
        provider: AuthProvider.EMAIL,
        email: loginDto.email,
      },
      select: {
        id: true,
        userId: true,
        passwordHash: true,
        user: true,
      },
    });
    if (!identity || !identity.passwordHash)
      throw new BadRequestException('Invalid email or password');

    const passwordValid = await argon2Util.verify(identity.passwordHash, loginDto.password);
    if (!passwordValid) throw new BadRequestException('Invalid email or password');

    const { accessToken, refreshToken } = await this.authService.generateTokens(identity.user);

    return {
      message: 'Login successful',
      data: {
        accessToken,
        refreshToken,
      },
    };
  }
}
