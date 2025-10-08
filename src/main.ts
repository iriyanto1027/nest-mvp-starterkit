import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppConfig } from './config';
import compression from 'compression';
import helmet from 'helmet';
import { Logger, Module, ValidationPipe } from '@nestjs/common';
import { Logger as PinoLogger } from 'nestjs-pino';
import { ConfigifyModule } from '@itgorillaz/configify';
import { ResponseTransformInterceptor } from '@common';
import { swaggerUtils } from '@common/helpers/swagger.util';

const logger = new Logger("Bootstrap");

@Module({
	imports: [ConfigifyModule.forRootAsync()],
})
class BootstrapConfigModule {}


async function bootstrap() {
  // Create a temporary application context to load the configuration
  const appContext = await NestFactory.createApplicationContext(
		BootstrapConfigModule,
	);
  const appConfig = appContext.get(AppConfig);
	appContext.close();
  
  // Create the actual application
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { bufferLogs: true });

  app.useLogger(app.get(PinoLogger));

  // Application settings
  app.enable("trust proxy");
  app.set("etag", "strong");
  app.useBodyParser('json', { limit: '10mb' });
  app.useBodyParser('urlencoded', { limit: '10mb', extended: true });

  // Security settings
  if (appConfig.isProduction()) {
    app.use(compression());
    app.use(helmet());
    app.enableCors({
      credentials: true,
      methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
      maxAge: 3600,
      origin: appConfig.allowedHosts,
    });
  }

  // globals middlewares, pipes, interceptors, etc
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: false,
    enableDebugMessages: appConfig.isDevelopment(),
  }));

  app.useGlobalInterceptors(
    new ResponseTransformInterceptor(),
  )

  // Swagger setup
  if (appConfig.isDevelopment()) swaggerUtils.setup(app);

  // Start the application
  const port = appConfig.port;
  await app.listen(port);

  logger.log(`Application is running on: http://localhost:${port}`);

  if (appConfig.isDevelopment()) {
    logger.log(`Swagger is running on: http://localhost:${port}/api`);
  }
}
void bootstrap();
