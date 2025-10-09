import { argon2Util } from '@common';
import { JwtConfig } from '@config';
import { PrismaService } from '@lib/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { User } from 'generated/prisma';
import { pick } from 'helper-fns';

@Injectable()
export class AuthService {
  private readonly BASE_JWT_OPTIONS: JwtSignOptions = {
    issuer: 'api.iriyanto.com',
    audience: 'web-app',
  };

  constructor(
    private readonly jwtConfig: JwtConfig,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async generateTokens(user: User): Promise<{ accessToken: string; refreshToken: string }> {
    const [accessToken, refreshToken] = await Promise.all([
      this.generateAccessToken(user),
      this.generateRefreshToken(user),
    ]);
    return { accessToken, refreshToken };
  }

  async generateAccessToken(user: User): Promise<string> {
    const options: JwtSignOptions = {
      ...this.BASE_JWT_OPTIONS,
      subject: user.id,
    };
    return this.jwtService.signAsync(
      {
        ...pick(user, ['name']),
      },
      options,
    );
  }

  async generateRefreshToken(user: User): Promise<string> {
    const refreshToken = crypto.randomUUID();
    const refreshTokenHash = await argon2Util.hash(refreshToken);

    const session = await this.prisma.session.create({
      data: {
        userId: user.id,
        refreshTokenHash,
        userAgent: 'unknown',
        ipAddress: 'unknown',
        expiresAt: new Date(Date.now() + this.jwtConfig.refreshExpiry * 1000),
      },
    });

    const options: JwtSignOptions = {
      ...this.BASE_JWT_OPTIONS,
      subject: user.id,
      secret: this.jwtConfig.refreshSecret,
      expiresIn: this.jwtConfig.refreshExpiry,
      jwtid: session.id,
    };
    return this.jwtService.signAsync({ sid: refreshToken }, options);
  }
}
