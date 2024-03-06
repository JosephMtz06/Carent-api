import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';
import * as dotenv from 'dotenv'

@Injectable()
export class AdminKeyGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<Request>()
    const authAdmin = request.header('auth-admin')
    if (authAdmin !== process.env['ADMIN_KEY']) throw new UnauthorizedException('This route is only access by admin')
    return true;
  }
}
