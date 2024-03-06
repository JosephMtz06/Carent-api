import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import * as dotenv from 'dotenv'
import { Request } from 'express';

dotenv.config()

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<Request>()
    const authKey = request.header('auth-key')
    if (authKey !== process.env['API_KEY']) throw new UnauthorizedException('You don\'t have access to this route ')
    return true
  }
}
