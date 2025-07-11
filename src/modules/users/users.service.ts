import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import { Child } from 'src/shared/entities/users/child.entity';
import { Manager } from 'src/shared/entities/users/manager.entity';

@Injectable()
export class UsersService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(Child)
    private childModel: typeof Child,
    @InjectModel(Manager)
    private managerModel: typeof Manager,
  ) {}

  async findChildById(id: string) {
    const child = await this.childModel.findOne({
      where: { id },
    });
    return child;
  }

  async findManagerById(id: string) {
    const manager = await this.managerModel.findOne({
      where: { id },
    });
    return manager;
  }
}
