import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService, HttpHealthIndicator } from '@nestjs/terminus';
import { AppConfig } from 'src/config';

@Controller('health')
export class HealthController {
  constructor(
    private readonly config: AppConfig,
    private health: HealthCheckService,
    private http: HttpHealthIndicator,
  ) {}

  @Get('ping')
  ping() {
    return { message: 'pong' };
  }

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () => this.http.pingCheck('api', `${this.config.apiUrl}/health/ping`),
    ]);
  }
}
