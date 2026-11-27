import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  private readonly Logger = new Logger(AllExceptionFilter.name);
  catch(exception: unknown, host: ArgumentsHost) {
    console.log('___INTERNET SUPER START SOCCER___');
    const response = host.switchToHttp().getResponse<Response>();

    const isHttpException = exception instanceof HttpException;

    const status = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const defaultMessage = 'Internal Server Error';
    const defaultError = 'Internal Server Error';

    let messages: string[] = [defaultMessage];
    let errorName: string = defaultError;

    if (isHttpException) {
      const responseBody = exception.getResponse();

      if (typeof responseBody === 'string') {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        messages[responseBody];
      }

      if (typeof responseBody === 'object' && responseBody !== null) {
        const { message, error } = responseBody as Record<string, any>;

        if (Array.isArray(message)) {
          messages = message as string[];
        } else if (typeof message === 'string') {
          messages = [message];
        }

        if (typeof error === 'string') {
          errorName = error;
        }
      }
    }

    if (!(exception instanceof HttpException)) {
      this.Logger.error(
        `Erro interno inesperado`,
        (exception as Error).stack || 'sem stack',
      );
    } else {
      this.Logger.warn(`${status} - ${errorName}: ${messages.join(' | ')}`);
    }

    return response.status(status).json({
      message: messages,
      // message: 'ai ja é D+',
      error: errorName,
      statusCode: status,
    });
  }
}

// @Catch()
// export class AllExceptionFilter implements ExceptionFilter {
//   constructor() {
//     console.log('ALL EXCEPTION FILTER CREATED');
//   }

//   catch(exception: unknown, host: ArgumentsHost) {
//     console.log('FILTER CATCH EXECUTED');
//     console.log(exception);

//     const response = host.switchToHttp().getResponse<Response>();

//     return response.status(500).json({
//       message: 'FILTER WORKED',
//     });
//   }
// }
