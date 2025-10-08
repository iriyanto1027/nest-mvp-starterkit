import { ConfigifyModule } from '@itgorillaz/configify';
import { Module } from '@nestjs/common';
import { HealthModule } from './modules/health/health.module';
import { PinoModule } from '@lib/pino/pino.module';

@Module({
  imports: [
    ConfigifyModule.forRootAsync(),
    PinoModule,
    HealthModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
