import { Configuration, Value } from '@itgorillaz/configify';

@Configuration()
export class AppConfig {
  @Value('NODE_ENV')
  nodeEnv: string;

  @Value('PORT', { default: 3000, parse: parseInt })
  port: number;

  @Value('API_URL')
  apiUrl: string;

  @Value('ALLOWED_HOSTS', {
    default: ['*'],
    parse: (val: string) => val.split(',').map((host) => host.trim()),
  })
  allowedHosts: string[];

  @Value('CLIENT_URL')
  clientUrl: string;

  isProduction(): boolean {
    return this.nodeEnv === 'production';
  }

  isDevelopment(): boolean {
    return this.nodeEnv === 'development';
  }

  isTest(): boolean {
    return this.nodeEnv === 'test';
  }
}
