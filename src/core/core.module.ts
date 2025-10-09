import { JwtConfig } from '@config';
import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      global: true,
      imports: [JwtConfig],
      inject: [JwtConfig],
      useFactory: async (config: JwtConfig) => ({
        secret: config.accessSecret,
        signOptions: {
          algorithm: 'HS256',
          expiresIn: config.accessExpiry,
        },
      }),
    }),
  ],
})
export class CoreModule {}
