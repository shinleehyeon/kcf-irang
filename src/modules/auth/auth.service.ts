import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { SignInDto } from './dto/sign-in.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async signIn(signInDto: SignInDto) {
    const { id, mode } = signInDto;
    let role: 'child' | 'parent' | 'doctor', user: any;

    if (mode === 'child') {
      user = await this.userService.findChildById(id);
      role = 'child';
    } else if (mode === 'manager') {
      user = await this.userService.findManagerById(id);
      role = user.role;
    } else {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return { id, role };
  }
}
