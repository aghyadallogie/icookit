// src/common/filters/all-exceptions.filter.ts
import { ArgumentsHost, Catch } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

@Catch()
export class AllExceptionsFilter extends BaseExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        console.error('>>> GLOBAL ERROR:', exception);
        super.catch(exception, host);
    }
}