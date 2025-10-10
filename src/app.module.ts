import { ConfigifyModule } from '@itgorillaz/configify';
import { Module } from '@nestjs/common';
import { PinoModule } from '@lib/pino/pino.module';
import { PrismaModule } from '@lib/prisma/prisma.module';
import { HealthModule } from '@modules/health/health.module';
import { UserModule } from '@modules/user/user.module';
import { AuthModule } from '@modules/auth/auth.module';
import { CoreModule } from './core/core.module';

@Module({
  imports: [
    // Core Modules
    CoreModule,

    // Lib Modules
    ConfigifyModule.forRootAsync(),
    PinoModule,
    HealthModule,
    PrismaModule,

    // Application Modules
    UserModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
