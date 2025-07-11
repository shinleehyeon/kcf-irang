import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class CookieAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const cookies = request.cookies;

    if (!cookies || !cookies.id || !cookies.role) {
      throw new UnauthorizedException('인증 정보가 없습니다.');
    }

    if (cookies.role !== 'child') {
      throw new UnauthorizedException(
        '환아 전용 계정이 아닙니다. 올바른 계정을 사용해주세요.',
      );
    }

    return true;
  }
}
