import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignInDto } from './dto/sign-in.dto';
import { ChildService } from '../users/child/child.service';
import { ManagerService } from '../users/manager/manager.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly childService: ChildService,
    private readonly managerService: ManagerService,
  ) {}

  async signIn(signInDto: SignInDto) {
    const { id, mode } = signInDto;
    let role: 'child' | 'parents' | 'doctor';
    let name: string;
    let user: any;

    if (mode === 'child') {
      user = await this.childService.findChildById(id, id, 'child', true);
      name = user.name;
      role = 'child';
    } else if (mode === 'manager') {
      user = await this.managerService.findManagerById(id);
      name = user.name;
      role = user.role;
    } else {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return { id, name, role };
  }
}
