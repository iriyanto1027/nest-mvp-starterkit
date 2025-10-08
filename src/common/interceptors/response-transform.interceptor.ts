import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Response } from 'express';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface APIResponse<T> {
  statusCode?: number;
  message?: string;
  data: T;
}

@Injectable()
export class ResponseTransformInterceptor<T> implements NestInterceptor<T, APIResponse<unknown>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<APIResponse<unknown>> {
    return next.handle().pipe(
      map((data: T) => {
        const statusCode = context.switchToHttp().getResponse<Response>().statusCode;

        // If data has a 'message' property, extract it
        if (
          data &&
          typeof data === 'object' &&
          data !== null &&
          'message' in data &&
          typeof (data as Record<string, unknown>).message === 'string'
        ) {
          const { message, ...rest } = data as { message: string; [key: string]: unknown };
          return {
            statusCode,
            message,
            data: rest,
          };
        }

        // If there is no 'message' property, return the data as is
        return {
          statusCode,
          data,
        };
      }),
    );
  }
}
