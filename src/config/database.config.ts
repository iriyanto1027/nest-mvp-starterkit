import { Configuration, Value } from '@itgorillaz/configify';

@Configuration()
export class DatabaseConfig {
  @Value('DATABASE_HOST')
  host: string;

  @Value('DATABASE_PORT', { parse: parseInt })
  port: number;

  @Value('DATABASE_USERNAME')
  username: string;

  // DATABASE_PASSWORD=postgres
  @Value('DATABASE_PASSWORD')
  password: string;

  @Value('DATABASE_NAME')
  name: string;

  @Value('DATABASE_URL')
  url: string;
}
