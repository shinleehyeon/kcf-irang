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

  async findChildByUUID(uuid: string) {
    const child = await this.childModel.findOne({
      where: { uuid },
    });
    return child;
  }

  async findChildById(id: string) {
    const child = await this.childModel.findOne({
      where: { id },
    });
    return child;
  }

  async findManagerByUUID(uuid: string) {
    const manager = await this.managerModel.findOne({
      where: { uuid },
    });
    return manager;
  }

  async findManagerById(id: string) {
    const manager = await this.managerModel.findOne({
      where: { id },
    });
    return manager;
  }

  async deleteChild(id: string) {
    await this.childModel.destroy({
      where: { id },
    });
    return { message: 'success' };
  }

  async deleteManager(id: string) {
    await this.managerModel.destroy({
      where: { id },
    });
    return { message: 'success' };
  }
}
