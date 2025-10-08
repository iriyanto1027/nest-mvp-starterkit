import { Module } from "@nestjs/common";
import { LoggerModule } from "nestjs-pino";
import { AppConfig } from "src/config";

@Module({
  imports: [
    LoggerModule.forRootAsync({
      imports: [AppConfig],
      inject: [AppConfig],
      useFactory: (appConfig: AppConfig) => ({
        pinoHttp: {
          name: 'nest-mvp',
          level: appConfig.isProduction() ? 'info' : 'debug',
          transport: appConfig.isProduction() ? undefined : {
            targets: [
              {
                target: 'pino-pretty',
                options: {
                  colorize: true,
                  translateTime: 'SYS:standard',
                  ignore: 'pid,hostname',
                },
              }
            ]
          },
        },
      }),
    }),
  ],
  exports: [LoggerModule],
})
export class PinoModule {}