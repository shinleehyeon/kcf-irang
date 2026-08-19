import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class ManagerGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const cookies = request.cookies;

    if (!cookies || !cookies.id || !cookies.role) {
      throw new UnauthorizedException('인증 정보가 없습니다.');
    }

    if (cookies.role !== 'parents' && cookies.role !== 'doctor') {
      throw new UnauthorizedException(
        '의료진 / 보호자 계정 외에는 접근할 수 없습니다.',
      );
    }

    return true;
  }
}
