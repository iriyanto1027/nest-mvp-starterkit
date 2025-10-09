import { Configuration, Value } from '@itgorillaz/configify';

@Configuration()
export class DatabaseConfig {
  @Value('DATABASE_URL')
  url: string;
}
