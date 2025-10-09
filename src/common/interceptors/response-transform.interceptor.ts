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

        if (data && typeof data === 'object' && !Array.isArray(data)) {
          if ('message' in data && 'data' in data) {
            return {
              statusCode,
              message: (data as any).message,
              data: (data as any).data,
            };
          } else if ('message' in data) {
            const { message, ...rest } = data as any;
            return {
              statusCode,
              message,
              data: rest,
            };
          } else if ('data' in data) {
            return {
              statusCode,
              message: undefined,
              data: (data as any).data,
            };
          } else {
            return {
              statusCode,
              message: undefined,
              data,
            };
          }
        } else if (Array.isArray(data)) {
          return {
            statusCode,
            message: undefined,
            data,
          };
        } else if (data === null || data === undefined) {
          return {
            statusCode,
            data: null,
          };
        } else {
          return {
            statusCode,
            data,
          };
        }
      }),
    );
  }
}
