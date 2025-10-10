import { Logger } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const logger = new Logger('Swagger:Util');

export const swaggerUtils = {
  setup(app: NestExpressApplication) {
    const config = new DocumentBuilder()
      .setTitle('NestJS MVP StarterKit')
      .setDescription('API documentation for the NestJS MVP StarterKit project')
      .setVersion('1.0')
      .build();

    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, documentFactory);
  },
};
