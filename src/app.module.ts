import { ConfigifyModule } from '@itgorillaz/configify';
import { Module } from '@nestjs/common';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [ConfigifyModule.forRootAsync(), HealthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
