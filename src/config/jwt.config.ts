import { Configuration, Value } from '@itgorillaz/configify';
import parse from 'parse-duration';

@Configuration()
export class JwtConfig {
  @Value('JWT_ACCESS_SECRET')
  accessSecret: string;

  @Value('JWT_ACCESS_EXPIRY', {
    parse: parse,
  })
  accessExpiry: number;

  @Value('JWT_REFRESH_SECRET')
  refreshSecret: string;

  @Value('JWT_REFRESH_EXPIRY', {
    parse: parse,
  })
  refreshExpiry: number;
}
